import { Suspense } from "react";
import { CalendarDays, Mail, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Contact <span>us</span>
          </>
        }
        description="Select a topic below and we will route your message to the right person. We aim to reply within 1–2 business days."
      />

      {/* Form */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Booking option: a plain outbound link, no embedded widget. */}
          <div className="max-w-2xl mx-auto mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-teal-50/60 border border-teal-100 rounded-2xl p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-teal-100 flex items-center justify-center shrink-0">
                <CalendarDays size={18} className="text-teal-600" strokeWidth={1.8} />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">
                  Book a 30-minute call
                </p>
                <p className="text-sm text-ink-500">
                  Prefer to talk? Pick a time that suits you.
                </p>
              </div>
            </div>
            <a
              href={company.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-ink text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-ink-800 transition-colors shrink-0"
            >
              Book a 30-minute call
            </a>
          </div>

          <Suspense
            fallback={
              <div className="max-w-2xl mx-auto h-96 bg-ink-50/40 rounded-2xl animate-pulse" />
            }
          >
            <ContactForm />
          </Suspense>

          <p className="mt-6 text-center text-sm text-ink-500">
            Prefer email? Reach us at{" "}
            <a
              href="mailto:info@nasken.ai"
              className="text-teal-600 hover:text-teal-700 font-medium"
            >
              info@nasken.ai
            </a>
          </p>
        </div>
      </section>

      {/* Office info */}
      <section className="py-16 md:py-24 bg-ink-50/40 border-t border-ink-100">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="bg-white border border-ink-100 rounded-2xl p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center mb-4">
                  <Phone size={18} className="text-teal-600" strokeWidth={1.8} />
                </div>
                <p className="text-xs uppercase tracking-widest text-ink-500 font-semibold mb-2">
                  Phone
                </p>
                <a
                  href="tel:+919449335634"
                  className="text-sm text-ink-700 hover:text-teal-600 transition-colors"
                >
                  +91 94493 35634
                </a>
              </div>
              <div>
                <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center mb-4">
                  <Mail size={18} className="text-teal-600" strokeWidth={1.8} />
                </div>
                <p className="text-xs uppercase tracking-widest text-ink-500 font-semibold mb-2">
                  Email
                </p>
                <a
                  href="mailto:info@nasken.ai"
                  className="text-sm text-ink-700 hover:text-teal-600 transition-colors block"
                >
                  info@nasken.ai
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
