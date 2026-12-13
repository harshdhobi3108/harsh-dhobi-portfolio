
"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Send,
} from "lucide-react";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(80, "Name cannot exceed 80 characters."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),

  subject: z
    .string()
    .trim()
    .min(3, "Please enter at least 3 characters.")
    .max(120, "Subject cannot exceed 120 characters."),

  message: z
    .string()
    .trim()
    .min(10, "Please enter at least 10 characters.")
    .max(5000, "Message cannot exceed 5000 characters."),
});

type ContactFormData = z.infer<typeof contactSchema>;

type FormField = keyof ContactFormData;

type ApiResponse = {
  success?: boolean;
  message?: string;
};

const initialForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const fields: {
  name: FormField;
  label: string;
  placeholder: string;
  autoComplete: string;
  maxLength: number;
}[] = [
  {
    name: "name",
    label: "Your name",
    placeholder: "Enter your name",
    autoComplete: "name",
    maxLength: 80,
  },
  {
    name: "email",
    label: "Email address",
    placeholder: "you@example.com",
    autoComplete: "email",
    maxLength: 254,
  },
  {
    name: "subject",
    label: "Subject",
    placeholder: "What would you like to discuss?",
    autoComplete: "off",
    maxLength: 120,
  },
];

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialForm);

  const [errors, setErrors] = useState<
    Partial<Record<FormField, string>>
  >({});

  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<
    "success" | "error" | ""
  >("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: FormField, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    setStatus("");
    setStatusType("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    const result = contactSchema.safeParse(form);

    if (!result.success) {
      const nextErrors: Partial<Record<FormField, string>> = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0] as FormField;

        if (!nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);
      setStatus("Please correct the highlighted fields.");
      setStatusType("error");

      return;
    }

    setErrors({});
    setStatus("");
    setStatusType("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(result.data),
      });

      let data: ApiResponse;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          "The server returned an unexpected response. Please try again."
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to send your message. Please try again later."
        );
      }

      setStatus(
        data.message || "Your message has been sent successfully!"
      );

      setStatusType("success");
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

      setStatusType("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="space-y-6"
    >
      {/* Text Fields */}
      {fields.map((field) => (
        <div key={field.name}>
          <label
            htmlFor={field.name}
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            {field.label}
          </label>

          <input
            id={field.name}
            name={field.name}
            type={field.name === "email" ? "email" : "text"}
            autoComplete={field.autoComplete}
            required
            maxLength={field.maxLength}
            disabled={isSubmitting}
            value={form[field.name]}
            onChange={(event) =>
              updateField(field.name, event.target.value)
            }
            placeholder={field.placeholder}
            aria-invalid={Boolean(errors[field.name])}
            aria-describedby={
              errors[field.name]
                ? `${field.name}-error`
                : undefined
            }
            className={`w-full rounded-lg border bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10 disabled:cursor-not-allowed disabled:opacity-60 ${
              errors[field.name]
                ? "border-red-400/60"
                : "border-white/10"
            }`}
          />

          {errors[field.name] && (
            <p
              id={`${field.name}-error`}
              className="mt-2 text-xs text-red-400"
            >
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}

      {/* Message */}
      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label
            htmlFor="message"
            className="block text-sm font-medium text-zinc-300"
          >
            Your message
          </label>

          <span className="text-xs tabular-nums text-zinc-500">
            {form.message.length}/5000
          </span>
        </div>

        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={5000}
          disabled={isSubmitting}
          value={form.message}
          onChange={(event) =>
            updateField("message", event.target.value)
          }
          placeholder="Tell me a little about your project, opportunity, or idea..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "message-error" : undefined
          }
          className={`w-full resize-y rounded-lg border bg-white/[0.03] px-4 py-3.5 text-sm leading-7 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10 disabled:cursor-not-allowed disabled:opacity-60 ${
            errors.message
              ? "border-red-400/60"
              : "border-white/10"
          }`}
        />

        {errors.message && (
          <p
            id="message-error"
            className="mt-2 text-xs text-red-400"
          >
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-4 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#101016] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black motion-reduce:animate-none"
              aria-hidden="true"
            />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send message
            <ArrowUpRight size={16} />
          </>
        )}
      </button>

      {/* Submission Status */}
      {status && (
        <div
          role={statusType === "error" ? "alert" : "status"}
          aria-live={statusType === "error" ? "assertive" : "polite"}
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
            statusType === "error"
              ? "border-red-400/20 bg-red-400/[0.06] text-red-300"
              : "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
          }`}
        >
          {statusType === "success" ? (
            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0"
            />
          ) : (
            <AlertCircle
              size={18}
              className="mt-0.5 shrink-0"
            />
          )}

          <p>{status}</p>
        </div>
      )}

      {/* Privacy Note */}
      <p className="text-xs leading-6 text-zinc-500">
        Your message is sent securely. Your contact details are used
        to respond to your enquiry.
      </p>
    </form>
  );
}