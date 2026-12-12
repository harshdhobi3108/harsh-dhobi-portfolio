"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  ArrowUpRight,
  CheckCircle2,
  Send,
} from "lucide-react";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please enter a subject."),
  message: z.string().trim().min(10, "Please enter at least 10 characters."),
});

type ContactFormData = z.infer<typeof contactSchema>;

const initialForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: keyof ContactFormData, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setStatus("");
    setStatusType("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    const result = contactSchema.safeParse(form);

    if (!result.success) {
      const nextErrors: Partial<
        Record<keyof ContactFormData, string>
      > = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactFormData;

        if (!nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);
      setStatus("Please correct the highlighted fields.");
      setStatusType("error");
      return;
    }

    setIsSubmitting(true);
    setStatus("");
    setStatusType("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(result.data),
      });

      const data: {
        success?: boolean;
        message?: string;
      } = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to send your message. Please try again."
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

  const fields: {
    name: keyof ContactFormData;
    label: string;
    placeholder: string;
  }[] = [
    {
      name: "name",
      label: "Your name",
      placeholder: "Enter your name",
    },
    {
      name: "email",
      label: "Email address",
      placeholder: "you@example.com",
    },
    {
      name: "subject",
      label: "Subject",
      placeholder: "What would you like to discuss?",
    },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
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
            autoComplete={
              field.name === "name"
                ? "name"
                : field.name === "email"
                  ? "email"
                  : "off"
            }
            value={form[field.name]}
            onChange={(event) =>
              updateField(field.name, event.target.value)
            }
            placeholder={field.placeholder}
            aria-invalid={Boolean(errors[field.name])}
            aria-describedby={
              errors[field.name] ? `${field.name}-error` : undefined
            }
            className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10"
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

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          Your message
        </label>

        <textarea
          id="message"
          name="message"
          rows={6}
          value={form.message}
          onChange={(event) =>
            updateField("message", event.target.value)
          }
          placeholder="Tell me a little about your project, opportunity, or idea..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="w-full resize-y rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm leading-7 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10"
        />

        {errors.message && (
          <p id="message-error" className="mt-2 text-xs text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-4 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send size={16} />
        {isSubmitting ? "Sending..." : "Send message"}
        {!isSubmitting && <ArrowUpRight size={16} />}
      </button>

      {status && (
        <p
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2 text-sm leading-6 ${
            statusType === "error" ? "text-red-400" : "text-zinc-400"
          }`}
        >
          {statusType === "success" && (
            <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
          )}
          {status}
        </p>
      )}

      <p className="text-xs leading-6 text-zinc-500">
        Your message is sent securely. Your contact details are used to
        respond to your enquiry.
      </p>
    </form>
  );
}