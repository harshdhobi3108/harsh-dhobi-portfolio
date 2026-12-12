
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
});

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL;

    if (!apiKey || !recipient) {
      console.error("Contact email environment variables are missing.");
      return Response.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return Response.json(
        { success: false, message: "Invalid request." },
        { status: 400 }
      );
    }

    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { success: false, message: "Please check your form details." },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = result.data;
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "Harsh Portfolio <onboarding@resend.dev>",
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
      return Response.json(
        { success: false, message: "Unable to send your message right now." },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}