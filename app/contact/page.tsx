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
      <section className="container-content py-10 sm:py-12">
        <p className="text-ink-muted">
          Email{" "}
          <a href={`mailto:${company.email}`} className="link">
            {company.email}
          </a>{" "}
          or book a 30-minute call.
        </p>
        <p className="mt-6">
          <a href={company.booking} {...external} className="btn-primary">
            Book a 30-minute call
          </a>
        </p>
      </section>
    </>
  );
}
