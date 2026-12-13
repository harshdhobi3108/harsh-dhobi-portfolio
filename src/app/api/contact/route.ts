
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(5000),
});

const MAX_BODY_SIZE = 16 * 1024;
const RATE_LIMIT_WINDOW = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

// Best-effort, per-instance rate limiting.
// Use Redis/Upstash for reliable limits across serverless instances.
const requestCounts = new Map<
  string,
  { count: number; resetAt: number }
>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return (
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  // Remove expired entries.
  for (const [key, value] of requestCounts.entries()) {
    if (value.resetAt <= now) {
      requestCounts.delete(key);
    }
  }

  const current = requestCounts.get(ip);

  if (!current || current.resetAt <= now) {
    requestCounts.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW,
    });

    return false;
  }

  if (current.count >= MAX_REQUESTS) {
    return true;
  }

  current.count += 1;
  requestCounts.set(ip, current);

  return false;
}

function jsonResponse(
  body: {
    success: boolean;
    message: string;
  },
  status = 200
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: Request) {
  try {
    // Check request content type.
    const contentType = request.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      return jsonResponse(
        {
          success: false,
          message: "Invalid request format.",
        },
        415
      );
    }

    // Check declared body size.
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > MAX_BODY_SIZE) {
      return jsonResponse(
        {
          success: false,
          message: "Request is too large.",
        },
        413
      );
    }

    // Apply basic rate limiting.
    const clientIp = getClientIp(request);

    if (isRateLimited(clientIp)) {
      return jsonResponse(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        429
      );
    }

    // Read and validate request body size.
    const rawBody = await request.text();

    const bodySize = new TextEncoder().encode(rawBody).length;

    if (bodySize > MAX_BODY_SIZE) {
      return jsonResponse(
        {
          success: false,
          message: "Request is too large.",
        },
        413
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse(
        {
          success: false,
          message: "Invalid request.",
        },
        400
      );
    }

    // Server-side validation.
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return jsonResponse(
        {
          success: false,
          message: "Please check your form details.",
        },
        400
      );
    }

    // Check environment configuration.
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !recipient || !sender) {
      console.error(
        "Contact API configuration is incomplete."
      );

      return jsonResponse(
        {
          success: false,
          message: "Email service is not configured.",
        },
        500
      );
    }

    const { name, email, subject, message } = result.data;

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: sender,
      to: [recipient],
      replyTo: email,
      subject: `Portfolio Enquiry: ${subject}`,
      text: [
        "You have received a new message from your portfolio.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend email error:", error);

      return jsonResponse(
        {
          success: false,
          message: "Unable to send your message right now.",
        },
        502
      );
    }

    return jsonResponse({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return jsonResponse(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      500
    );
  }
}
