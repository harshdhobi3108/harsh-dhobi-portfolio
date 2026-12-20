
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
  type: "text" | "email";
}[] = [
  {
    name: "name",
    label: "Your name",
    placeholder: "Enter your name",
    autoComplete: "name",
    maxLength: 80,
    type: "text",
  },
  {
    name: "email",
    label: "Email address",
    placeholder: "you@example.com",
    autoComplete: "email",
    maxLength: 254,
    type: "email",
  },
  {
    name: "subject",
    label: "Subject",
    placeholder: "What would you like to discuss?",
    autoComplete: "off",
    maxLength: 120,
    type: "text",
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

  const inputClass = (field: FormField) =>
    `w-full rounded-xl border bg-white/[0.025] px-4 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/20 hover:border-white/[0.18] focus:border-violet-400/60 focus:bg-violet-400/[0.025] focus:ring-4 focus:ring-violet-400/[0.07] disabled:cursor-not-allowed disabled:opacity-50 ${
      errors[field]
        ? "border-red-400/50 focus:border-red-400/70 focus:ring-red-400/[0.07]"
        : "border-white/[0.09]"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="space-y-7"
    >
      {/* Text Fields */}
      {fields.map((field, index) => (
        <div key={field.name}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <label
              htmlFor={field.name}
              className="text-[13px] font-medium text-white/75"
            >
              {field.label}
              <span className="ml-1 text-violet-300">*</span>
            </label>

            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/20">
              0{index + 1}
            </span>
          </div>

          <input
            id={field.name}
            name={field.name}
            type={field.type}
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
            className={inputClass(field.name)}
          />

          {errors[field.name] && (
            <p
              id={`${field.name}-error`}
              className="mt-2 flex items-center gap-2 text-xs text-red-400"
            >
              <AlertCircle size={13} />
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}

      {/* Message */}
      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <label
            htmlFor="message"
            className="text-[13px] font-medium text-white/75"
          >
            Your message
            <span className="ml-1 text-violet-300">*</span>
          </label>

          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/25">
            04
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
            errors.message
              ? "message-error message-count"
              : "message-count"
          }
          className={`${inputClass("message")} min-h-40 resize-y leading-7`}
        />

        <div className="mt-2 flex items-start justify-between gap-3">
          {errors.message ? (
            <p
              id="message-error"
              className="flex items-center gap-2 text-xs text-red-400"
            >
              <AlertCircle size={13} />
              {errors.message}
            </p>
          ) : (
            <span className="text-xs text-white/25">
              Minimum 10 characters
            </span>
          )}

          <span
            id="message-count"
            className="shrink-0 text-xs tabular-nums text-white/25"
          >
            {form.message.length.toLocaleString("en-US")}/5,000
          </span>
        </div>
      </div>

      {/* Submit */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-white px-6 py-4 text-sm font-semibold text-[#09090d] transition-all duration-300 hover:bg-violet-200 hover:shadow-[0_8px_35px_rgba(139,92,246,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#101014] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-48"
        >
          {isSubmitting ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-black/25 border-t-black motion-reduce:animate-none"
                aria-hidden="true"
              />
              Sending...
            </>
          ) : (
            <>
              <Send
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
              Send message
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </>
          )}
        </button>
      </div>

      {/* Submission Status */}
      {status && (
        <div
          role={statusType === "error" ? "alert" : "status"}
          aria-live={statusType === "error" ? "assertive" : "polite"}
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
            statusType === "error"
              ? "border-red-400/20 bg-red-400/[0.06] text-red-300"
              : "border-violet-400/20 bg-violet-400/[0.06] text-violet-200"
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
      <div className="flex items-start gap-3 border-t border-white/[0.07] pt-5">
        <div className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/70" />

        <p className="text-xs leading-6 text-white/30">
          Your message is sent securely. Your contact details are
          used only to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}
