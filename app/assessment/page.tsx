import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { GuideTable } from "@/components/guide";
import { shareImage } from "@/components/seo";
import { startSteps } from "@/components/siteData";
import {
  ArrowLink,
  BulletList,
  ButtonLink,
  Container,
  CtaBand,
  SectionHeader,
  SmallLabel,
} from "@/components/ui";

const title = "Two-Week Healthcare AI Assessment — Nasken AI";

const description =
  "A fixed-fee, two-week review of your AI plans, data and systems. You get a ranked findings report, a roadmap and a walkthrough call.";

const url = "https://www.nasken.ai/assessment";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

const areas = [
  {
    title: "The AI you use or want",
    text: "Which tools are in use, what they do, who checks their work, and which new ideas are worth paying for.",
  },
  {
    title: "Your data",
    text: "Where it is, what is missing or wrong, and whether it is good enough for what you want to do.",
  },
  {
    title: "Your systems",
    text: "What connects to what, where staff type things twice, and what would need to change.",
  },
  {
    title: "Your rules and risks",
    text: "What could harm a patient or member, and which rules, such as HIPAA, affect your plans.",
  },
];

// Made up. Keep it labeled as an example.
const exampleFindings = [
  ["High", "Staff retype prior authorization requests into two systems.", "Pilot AI on one request type"],
  ["Medium", "An AI tool is in use with nobody named to check it.", "Name an owner and a monthly check"],
  ["Low", "Two teams pay for similar AI tools.", "Keep one"],
];

export default function AssessmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Where to start"
        title="A two-week healthcare AI assessment"
        description="We review your AI plans, data and systems, then tell you what to fix and what to build first. We agree a fixed fee before we start. We work with clients in any US state."
      />

      <section className="py-16 md:py-20">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-[34px]">
              What we look at
            </h2>
            <dl className="divide-y divide-ink-100">
              {areas.map((a) => (
                <div key={a.title} className="space-y-1 py-4 first:pt-0">
                  <dt className="text-lg font-bold text-ink">{a.title}</dt>
                  <dd className="text-base leading-relaxed text-ink-700">{a.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="space-y-4 rounded-xl border border-ink-100 bg-ink-50 p-7 lg:col-span-5">
            <SmallLabel>What you get</SmallLabel>
            <BulletList
              items={[
                "A written report, with findings ranked by impact",
                "A roadmap: what to do first, next and later",
                "A call to walk through it with your team",
              ]}
            />
            <p className="text-[15px] leading-relaxed text-ink-500">
              The report is yours. Act on it yourselves, with us, or with someone else.
            </p>
            <ButtonLink href={company.booking}>Book a 30-minute call</ButtonLink>
          </aside>
        </Container>
      </section>

      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader
            eyebrow="Example"
            title="What a finding looks like"
            intro="These are made up, to show the format. They don't come from a real client."
          />
          <div className="max-w-4xl rounded-xl bg-white">
            <GuideTable
              head={["Impact", "What we found", "What to do first"]}
              rows={exampleFindings}
            />
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-ink">What we need from you</h2>
            <BulletList
              items={[
                "One person who can answer questions and introduce us",
                "Time with a few people who do the daily work",
                "A list of your systems and AI tools, even an incomplete one",
              ]}
            />
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-ink">A good fit if</h2>
            <BulletList
              items={[
                "You have several AI ideas and can't fund them all",
                "AI tools are already in use without shared rules",
                "A project has stalled because of the data",
              ]}
            />
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-ink">Not needed if</h2>
            <BulletList
              items={[
                "You already know the one thing you want built",
                "A free guide or template answers your question",
                "You need a legal opinion or a certificate",
              ]}
            />
            <ArrowLink href="/resources">Free guides and templates</ArrowLink>
          </div>
        </Container>
      </section>

      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader eyebrow="How it works" title="From first call to finished work" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {startSteps.map((s) => (
              <li key={s.title} className="space-y-2 border-t-[3px] border-teal-500 pt-4">
                <h3 className="text-xl font-bold text-ink">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink-500">{s.text}</p>
              </li>
            ))}
          </ol>
          <ArrowLink href="/security">How we handle your data</ArrowLink>
        </Container>
      </section>

      <CtaBand
        title="Find out where to start."
        text="Book a 30-minute call. We'll tell you whether an assessment is worth it for you."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
