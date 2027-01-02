import Image from "next/image";
import {
  Award,
  BookOpen,
  Briefcase,
  Cloud,
  FlaskConical,
  GraduationCap,
  KeyRound,
  LayoutGrid,
  Sparkles,
  Tag,
  UserPlus,
  Users,
} from "lucide-react";
import IconTile from "@/components/IconTile";
import { AboutJsonLd } from "@/components/JsonLd";
import { WorkSteps } from "@/components/PageArt";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { pageMetadata } from "@/components/seo";
import {
  aboutValues,
  credentials,
  founder,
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

// Icons follow the order of the lists in siteData.ts.
const programIcons = [Cloud, LayoutGrid, Sparkles];
const credentialIcons = [Briefcase, Award, Users, GraduationCap];
const valueIcons = [Tag, BookOpen, FlaskConical, KeyRound];

export default function AboutPage() {
  return (
    <>
      <AboutJsonLd />
      {/* The mission line becomes the heading once company.ts has it. */}
      <PageHeader
        eyebrow="About"
        title={company.mission || "About Nasken"}
        description="Nasken is an AI and data engineering firm focused on healthcare and public health. We work with healthcare providers, health tech companies and health insurers."
        art={<WorkSteps />}
      />

      {/* Partner programs */}
      <section className="py-16 md:py-20">
        <Container className="space-y-6">
          <SectionHeader
            title="Partner programs"
            intro="Nasken is a member of three programs."
          />
          <ul className="grid gap-5 md:grid-cols-3">
            {partnerPrograms.map((p, i) => (
              <li
                key={p}
                className="flex items-center gap-4 rounded-2xl border border-ink-200 bg-white p-5 text-lg font-bold leading-snug text-ink"
              >
                <IconTile icon={programIcons[i] ?? Cloud} />
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Founder */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container>
          <div className="grid overflow-hidden rounded-2xl border border-ink-200 bg-white lg:grid-cols-[22rem_1fr]">
            <div className="flex flex-col items-start justify-between gap-8 bg-teal-800 p-8 text-white">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  width={280}
                  height={350}
                  className="rounded-xl object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-teal-100 font-display text-4xl font-extrabold text-teal-800"
                >
                  {founder.name
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </span>
              )}
              <div className="space-y-2">
                <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight">
                  {founder.name}{" "}
                  <span className="whitespace-nowrap">({founder.shortName})</span>
                </h2>
                <p className="text-lg text-teal-100">Founder and CEO</p>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-7 p-7 md:p-9">
              {founder.why && (
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-ink">Why this work</h3>
                  <p className="text-[17px] leading-relaxed text-ink-700">{founder.why}</p>
                </div>
              )}
              <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {credentials.map((c, i) => (
                  <li key={c.text} className="flex items-start gap-4">
                    <IconTile icon={credentialIcons[i] ?? Award} />
                    <p className="pt-1 text-[17px] font-semibold leading-snug text-ink">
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
                    </p>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-8 border-t border-ink-100 pt-5">
                <ArrowLink href={founder.linkedin}>LinkedIn</ArrowLink>
                <ArrowLink href={company.github}>GitHub</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* How we staff work */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-5 rounded-2xl bg-teal-50 p-7 sm:flex-row sm:items-start md:p-9">
            <span
              aria-hidden="true"
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white"
            >
              <UserPlus size={28} />
            </span>
            <div className="max-w-3xl space-y-2">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">
                How we staff work
              </h2>
              <p className="text-lg leading-relaxed text-ink-700">{teamStatement}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader title="How we work" />
          <ul className="grid gap-5 md:grid-cols-2">
            {aboutValues.map((v, i) => (
              <li
                key={v.title}
                className="flex items-start gap-5 rounded-2xl border border-ink-200 bg-white p-6"
              >
                <IconTile icon={valueIcons[i] ?? Tag} />
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-ink">{v.title}</h3>
                  <p className="text-base leading-relaxed text-ink-700">{v.text}</p>
                  <ArrowLink href={v.link.href}>{v.link.label}</ArrowLink>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title="Tell us the outcome you need." />
    </>
  );
}
