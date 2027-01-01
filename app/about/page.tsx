import Image from "next/image";
import { AboutJsonLd } from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { pageMetadata } from "@/components/seo";
import {
  aboutValues,
  companyFacts,
  credentials,
  founder,
  milestones,
  partnerPrograms,
  teamStatement,
} from "@/components/siteData";
import { ArrowLink, Container, CtaBand, SectionHeader, SmartLink } from "@/components/ui";

export const metadata = pageMetadata({
  title: "About: Healthcare AI Engineering in Boston — Nasken",
  description:
    "Nasken is a Boston-based AI and data engineering firm working with healthcare providers, health tech companies and health insurers anywhere in the US.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutJsonLd />
      {/* The mission line becomes the heading once company.ts has it. */}
      <PageHeader
        eyebrow="About"
        title={company.mission || "About Nasken"}
        description="Nasken is an AI and data engineering firm focused on healthcare and public health. We work with healthcare providers, health tech companies and health insurers."
      />

      {/* Company facts */}
      <section className="py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader
            title="Company facts"
            link={{ href: "/security", label: "Security and data" }}
          />
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {companyFacts.map((f) => (
              <li key={f.title} className="space-y-1 border-t-[3px] border-teal-500 pt-4">
                <p className="text-lg font-bold text-ink">{f.title}</p>
                <p className="text-base leading-relaxed text-ink-700">{f.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Partner programs */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-6">
          <SectionHeader title="Partner programs" intro="Nasken is a member of three programs." />
          <ul className="grid gap-5 md:grid-cols-3">
            {partnerPrograms.map((p) => (
              <li
                key={p}
                className="rounded-xl border border-ink-100 bg-white p-6 text-lg font-bold text-ink"
              >
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Founder */}
      <section className="py-16 md:py-20">
        <Container className="flex flex-wrap items-start gap-12">
          {founder.photo && (
            <Image
              src={founder.photo}
              alt={founder.name}
              width={280}
              height={350}
              className="rounded-xl object-cover"
            />
          )}
          <div className="max-w-3xl flex-1 space-y-5 sm:basis-[28rem]">
            <SectionHeader title={`${founder.name} (${founder.shortName})`} intro="Founder and CEO" />
            {founder.why && (
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-ink">Why this work</h3>
                <p className="text-[17px] leading-relaxed text-ink-700">{founder.why}</p>
              </div>
            )}
            <ul className="list-disc space-y-1.5 pl-5 text-[17px] leading-relaxed text-ink-700 marker:text-teal-500">
              {credentials.map((c) => (
                <li key={c.text}>
                  {c.href ? (
                    <SmartLink
                      href={c.href}
                      className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
                    >
                      {c.text}
                    </SmartLink>
                  ) : (
                    c.text
                  )}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-x-8">
              <ArrowLink href={founder.linkedin}>LinkedIn</ArrowLink>
              <ArrowLink href={company.github}>GitHub</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      {/* How we staff work */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container>
          <SectionHeader
            title="How we staff work"
            intro={teamStatement}
            link={{ href: "/services#work-delivered", label: "Work we've delivered" }}
          />
        </Container>
      </section>

      {/* How we work */}
      <section className="py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader title="How we work" />
          <ul className="grid gap-x-12 gap-y-7 md:grid-cols-2">
            {aboutValues.map((v) => (
              <li key={v.title} className="space-y-1">
                <h3 className="text-xl font-bold text-ink">{v.title}</h3>
                <p className="text-base leading-relaxed text-ink-700">{v.text}</p>
                <ArrowLink href={v.link.href}>{v.link.label}</ArrowLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Milestones */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-6">
          <SectionHeader title="Milestones" />
          <ol className="max-w-3xl divide-y divide-ink-200 border-y border-ink-200">
            {milestones.map((m) => (
              <li key={m.text} className="grid gap-x-8 py-4 sm:grid-cols-[11rem_1fr]">
                <span className="font-bold text-ink">{m.date}</span>
                <span className="text-ink-700">{m.text}</span>
              </li>
            ))}
          </ol>
          <p className="text-base text-ink-700">
            Buying through a government contract?{" "}
            <SmartLink
              href="/government"
              className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800"
            >
              See our government page
            </SmartLink>
          </p>
        </Container>
      </section>

      <CtaBand title="Tell us the outcome you need." />
    </>
  );
}
