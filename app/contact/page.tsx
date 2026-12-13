import type { Metadata } from "next";
import { Linkedin, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import BookingCard from "@/components/BookingCard";
import { company } from "@/components/company";

const description =
  "Contact Nasken AI about AI and data engineering for healthcare organisations and health plans. Email info@nasken.ai, book a call or send a message.";

export const metadata: Metadata = {
  title: "Contact — Nasken AI",
  description,
  alternates: { canonical: "https://www.nasken.ai/contact" },
  openGraph: {
    title: "Contact — Nasken AI",
    description,
    url: "https://www.nasken.ai/contact",
    siteName: "Nasken AI",
    type: "website",
  },
};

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
        description="Tell us what you are working on. We aim to reply within 1–2 business days."
      />

      {/* Form */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <BookingCard />

          <ContactForm />

          <p className="mt-6 text-center text-sm text-ink-500">
            Prefer email? Reach us at{" "}
            <a
              href="mailto:info@nasken.ai"
              className="text-teal-700 hover:text-teal-700 font-medium"
            >
              info@nasken.ai
            </a>
          </p>
        </div>
      </section>

      {/* Office info */}
      <section className="py-16 md:py-24 bg-ink-50/40 border-t border-ink-100">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="bg-white border border-ink-100 rounded-md p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="mb-4">
                  <Linkedin size={18} className="text-teal-700" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <p className="text-sm text-ink-500 font-semibold mb-2">
                  LinkedIn
                </p>
                <a
                  href={company.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-700 hover:text-teal-600 transition-colors"
                >
                  Nasken on LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <div>
                <div className="mb-4">
                  <Mail size={18} className="text-teal-700" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <p className="text-sm text-ink-500 font-semibold mb-2">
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
