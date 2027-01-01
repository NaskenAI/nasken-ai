import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import ContactForm from "@/components/ContactForm";
import { company } from "@/components/company";
import { faqs } from "@/components/siteData";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

const description =
  "Contact Nasken about AI and data engineering for healthcare and health insurance. Book a call, send a message or email info@nasken.ai.";

export const metadata: Metadata = {
  title: "Contact — Nasken",
  description,
  alternates: { canonical: "https://www.nasken.ai/contact" },
  openGraph: {
    title: "Contact — Nasken",
    description,
    url: "https://www.nasken.ai/contact",
    siteName: "Nasken",
    images: [shareImage],
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink-50 border-b border-ink-100">
        <Container className="py-14 md:py-20 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-ink leading-[1.1] text-balance">
              Tell us the outcome you need
            </h1>
            <p className="text-lg text-ink-700 leading-relaxed">
              {"Book a 30-minute scoping call, or send a message and we'll reply within 1–2 business days. We work with clients in any US state."}
            </p>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-ink-100 bg-white p-5">
                <div>
                  <p className="text-[17px] font-bold text-ink">Book a 30-minute scoping call</p>
                  <p className="text-[15px] text-ink-500">Pick a time that suits you.</p>
                </div>
                <ButtonLink href={company.booking} size="sm">
                  Choose a time
                </ButtonLink>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-ink-100 bg-white p-5">
                <div>
                  <p className="text-[17px] font-bold text-ink">Email</p>
                  <p className="text-[15px] text-ink-500">For anything else.</p>
                </div>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex min-h-11 items-center text-[15px] font-semibold text-teal-700 hover:text-teal-800"
                >
                  {company.email}
                </a>
              </div>
            </div>

            <p className="text-[15px] text-ink-700">{company.base}</p>

            <p className="text-sm text-ink-500 leading-relaxed">
              {"Please don't send patient information or other protected health information by email or through this form."}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-extrabold text-ink">Send a message</h2>
            <ContactForm />
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="space-y-8">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-ink">
            Questions buyers ask first
          </h2>
          <dl className="grid md:grid-cols-2 gap-x-12 gap-y-7">
            {faqs.map((f) => (
              <div key={f.q} className="space-y-1.5">
                <dt className="text-lg font-bold text-ink">{f.q}</dt>
                <dd className="text-[15px] text-ink-500 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
