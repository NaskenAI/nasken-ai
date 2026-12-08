import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { company, external } from "@/components/company";

const description = "Email info@nasken.ai or book a 30-minute call.";

export const metadata: Metadata = {
  title: "Contact | Nasken",
  description,
  alternates: { canonical: "https://www.nasken.ai/contact" },
  openGraph: {
    title: "Contact | Nasken",
    description,
    url: "https://www.nasken.ai/contact",
    siteName: "Nasken",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Contact | Nasken", description },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" />

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <p className="text-lg text-ink-600 leading-relaxed">
            Email{" "}
            <a
              href={`mailto:${company.email}`}
              className="text-teal-700 underline underline-offset-4 hover:text-teal-800"
            >
              {company.email}
            </a>{" "}
            or book a 30-minute call.
          </p>
          <a
            href={company.booking}
            {...external}
            className="mt-6 inline-flex items-center bg-teal-600 text-white px-6 py-3.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors"
          >
            Book a 30-minute call
          </a>
        </div>
      </section>
    </>
  );
}
