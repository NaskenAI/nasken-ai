"use client";

import { useState, useId } from "react";
import { Send, AlertCircle, Loader2 } from "lucide-react";

// Collects name, email, company (optional) and message, nothing else.
// Old links with ?subject= still work; the parameter is ignored.
const emptyForm = {
  fullName: "",
  email: "",
  organization: "",
  message: "",
  website: "", // honeypot
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(
          data?.error ||
            "Something went wrong sending your message."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Something went wrong sending your message.");
    } finally {
      setSending(false);
    }
  };

  const messageId = useId();
  const missing = [
    !form.fullName && "your name",
    !form.email && "your email",
    !form.message && "a message",
  ].filter(Boolean) as string[];

  if (submitted) {
    return (
      <div className="max-w-2xl bg-white border border-teal-200 rounded-md p-10 md:p-14">
        <div className="w-16 h-16 rounded-sm bg-teal-50 border border-teal-100 flex items-center justify-center mx-auto mb-6">
          <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-current text-teal-700" />
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-3">
          Thanks — we&apos;ve got your message.
        </h3>
        <p className="text-base text-ink-500 leading-relaxed max-w-md mx-auto">
          We&apos;ll get back to you within 1–2 business days. For anything
          urgent, email us directly at{" "}
          <a
            href="mailto:info@nasken.ai"
            className="text-teal-700 hover:text-teal-700 underline underline-offset-2"
          >
            info@nasken.ai
          </a>
          .
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm(emptyForm);
            setError("");
          }}
          className="mt-8 text-sm text-ink-500 hover:text-ink-700 underline underline-offset-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative bg-white border border-ink-100 rounded-xl p-8 md:p-10"
    >
      {/* Form fields */}
      <div className="space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          <Field
            label="Full name"
            required
            value={form.fullName}
            onChange={(v) => setForm({ ...form, fullName: v })}
            placeholder="Your name"
            type="text"
          />
          <Field
            label="Email"
            required
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
            placeholder="you@example.com"
            type="email"
          />
        </div>

        <Field
          label="Company (optional)"
          value={form.organization}
          onChange={(v) => setForm({ ...form, organization: v })}
          placeholder="Your company or organization"
          type="text"
        />

        <div>
          <label
            htmlFor={messageId}
            className="block text-sm text-ink-500 font-semibold mb-2"
          >
            Message <span className="text-coral-500">*</span>
          </label>
          <textarea
            id={messageId}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us what you're working on and where you need help."
            rows={6}
            className="w-full px-4 py-3 rounded-md border border-ink-200 bg-white text-ink placeholder:text-ink-300 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 transition-all resize-none"
          />
        </div>
      </div>

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="mt-7 flex items-start gap-3 p-4 rounded-md border border-coral-200 bg-coral-50"
        >
          <AlertCircle
            size={16}
            className="text-coral-500 mt-0.5 shrink-0"
            strokeWidth={2}
          />
          <p className="text-sm text-ink-700 leading-relaxed">
            {error} Please email us directly at{" "}
            <a
              href="mailto:info@nasken.ai"
              className="text-teal-700 hover:text-teal-700 underline underline-offset-2"
            >
              info@nasken.ai
            </a>
            .
          </p>
        </div>
      )}

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-ink-100">
        <div className="text-xs text-ink-500 leading-relaxed max-w-xs">
          <p className="mb-1">What happens next: we reply within 1–2 business days.</p>
          <p>
            We handle your details as set out in our{" "}
            {/* New tab, so a half-written message is not lost. */}
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline underline-offset-2"
            >
              Privacy Policy
            </a>
            .
          </p>
          <p aria-live="polite" className="mt-1 text-ink-500">
            {missing.length > 0 &&
              `To send, add ${missing.slice(0, -1).join(", ")}${
                missing.length > 1 ? " and " : ""
              }${missing[missing.length - 1]}.`}
          </p>
        </div>
        <button
          type="submit"
          disabled={
            sending ||
            !form.fullName ||
            !form.email ||
            !form.message
          }
          className="group inline-flex items-center justify-center gap-2 bg-ink text-white px-7 py-3.5 rounded-md text-sm font-medium hover:bg-ink-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {sending ? "Sending…" : "Send message"}
          {sending ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Send
              size={14}
              className="group-hover:-translate-y-0.5 transition-transform"
            />
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  required,
  value,
  onChange,
  placeholder,
  type,
}: {
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type: string;
}) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm text-ink-500 font-semibold mb-2"
      >
        {label}{" "}
        {required && <span className="text-coral-500">*</span>}
      </label>
      <input
        id={id}
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-md border border-ink-200 bg-white text-ink placeholder:text-ink-300 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 transition-all"
      />
    </div>
  );
}
