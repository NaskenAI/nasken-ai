import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { founder, principles, ruralCommitments } from "@/components/siteData";
import {
  ArrowLink,
  Container,
  CtaBand,
  Eyebrow,
  SectionHeader,
} from "@/components/ui";

const description =
  "Nasken Inc. is an AI and data engineering firm based in Boston, Massachusetts, working with healthcare providers, health tech companies and health insurers.";

export const metadata: Metadata = {
  title: "About Nasken: Healthcare AI Engineering in Boston",
  description,
  alternates: { canonical: "https://www.nasken.ai/about" },
  openGraph: {
    title: "About Nasken: Healthcare AI Engineering in Boston",
    description,
    url: "https://www.nasken.ai/about",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About Nasken"
        description="Nasken Inc. is an AI and data engineering firm based in Boston, Massachusetts. We work with healthcare providers, health tech companies and health insurers."
      />

      {/* Founder */}
      <section className="py-16 md:py-20">
        <Container className="flex flex-wrap items-center gap-12">
          {founder.photo && (
            <Image
              src={founder.photo}
              alt={founder.name}
              width={280}
              height={350}
              className="rounded-xl object-cover"
            />
          )}
          <div className="flex-1 basis-[28rem] space-y-4">
            <Eyebrow>{"Who you'll work with"}</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">
              {founder.name}, {founder.role}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[17px] text-ink-700 leading-relaxed marker:text-teal-500">
              {founder.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <ArrowLink href={founder.linkedin}>LinkedIn profile</ArrowLink>
          </div>
        </Container>
      </section>

      {/* Rural healthcare */}
      <section id="rural-healthcare" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Rural healthcare"
            title="Our commitment to rural healthcare"
            intro="Rural hospitals and clinics need the same AI and data work as large health systems, usually with much smaller teams and budgets. We want what we build to work for them too."
            link={{ href: "/industries#rural", label: "How we help rural providers" }}
          />
          <div className="grid md:grid-cols-3 gap-5">
            {ruralCommitments.map((c) => (
              <div
                key={c.title}
                className="flex flex-col gap-2 rounded-xl border border-ink-100 bg-white p-6"
              >
                <h3 className="text-[19px] font-bold text-ink">{c.title}</h3>
                <p className="text-[15px] text-ink-500 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader eyebrow="How we work" title="What you can expect from us" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {principles.map((p) => (
              <div
                key={p.title}
                className="flex flex-col gap-2 rounded-xl border border-ink-100 bg-white p-6"
              >
                <h3 className="text-[19px] font-bold text-ink">{p.title}</h3>
                <p className="text-[15px] text-ink-500 leading-relaxed">{p.text}</p>
                {p.link && <ArrowLink href={p.link.href}>{p.link.label}</ArrowLink>}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Tell us the outcome you need."
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
