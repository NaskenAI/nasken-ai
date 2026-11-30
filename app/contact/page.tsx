import { Suspense } from "react";
import { Mail, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-12 md:pt-28 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
        <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-40 pointer-events-none [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-200 bg-teal-50 text-teal-700 text-xs font-medium tracking-wide uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse-soft" />
            Contact
          </div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-ink leading-[1.05] text-balance">
            Contact{" "}
            <span className="italic text-teal-600">us.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-ink-500 max-w-2xl mx-auto leading-relaxed text-balance">
            Select a topic below and we will route your message to the right
            person. We aim to reply within 1–2 business days.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Suspense
            fallback={
              <div className="max-w-2xl mx-auto h-96 bg-ink-50/40 rounded-3xl animate-pulse" />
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
          <div className="bg-white border border-ink-100 rounded-3xl p-8 md:p-10">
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
