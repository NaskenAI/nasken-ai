import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import {
  blogPosts,
  formatDate,
  guides,
  hasResources,
  podcastEpisodes,
  podcastName,
  questions,
  whitePapers,
} from "@/components/resourcesData";
import {
  ButtonLink,
  Container,
  CtaBand,
  SectionHeader,
  SmallLabel,
  SmartLink,
} from "@/components/ui";

const description =
  "Plain answers and free templates on AI and health data, for clinics, hospitals and health insurers.";

export const metadata: Metadata = {
  title: "Resources — Nasken AI",
  description,
  alternates: { canonical: "https://www.nasken.ai/resources" },
  openGraph: {
    title: "Resources — Nasken AI",
    description,
    url: "https://www.nasken.ai/resources",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

const readers = ["Getting started", "Clinics and hospitals", "Health insurers"] as const;

// The page exists only once resourcesData.ts has at least one item; until
// then it returns 404 and the menus leave it out.
export default function ResourcesPage() {
  if (!hasResources) notFound();

  const links = [
    guides.length > 0 && { href: "#guides", label: "Guides and templates" },
    questions.length > 0 && { href: "#questions", label: "Common questions" },
    whitePapers.length > 0 && { href: "#white-papers", label: "White papers" },
    blogPosts.length > 0 && { href: "#blog", label: "Blog" },
    podcastEpisodes.length > 0 && { href: "#podcast", label: "Podcast" },
  ].filter((l): l is { href: string; label: string } => Boolean(l));

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Resources"
        description={description}
        links={links}
      />

      {guides.length > 0 && (
        <section id="guides" className="scroll-mt-24 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader
              eyebrow="Guides"
              title="Guides and templates"
              intro="Practical guides with free templates you can use and change."
            />
            <div className="grid md:grid-cols-2 gap-5">
              {guides.map((g) => (
                <article
                  key={g.href}
                  className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
                >
                  <p className="text-[13px] font-semibold text-teal-700">{g.topic}</p>
                  <h3 className="text-[21px] font-bold leading-snug text-ink">
                    <SmartLink href={g.href} className="hover:text-teal-700">
                      {g.title}
                    </SmartLink>
                  </h3>
                  <p className="text-[15px] text-ink-500 leading-relaxed">{g.summary}</p>
                  <p className="mt-auto text-sm text-ink-500">
                    <time dateTime={g.date}>{formatDate(g.date)}</time>
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {questions.length > 0 && (
        <section id="questions" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader
              eyebrow="Common questions"
              title="Plain answers to common questions"
              intro="Short answers, with links to the official rules."
            />
            <div className="grid gap-5 md:grid-cols-3">
              {readers.map((reader) => (
                <div
                  key={reader}
                  className="space-y-5 rounded-xl border border-ink-100 bg-white p-7"
                >
                  <h3 className="text-[21px] font-bold text-ink">{reader}</h3>
                  {questions
                    .filter((q) => q.reader === reader)
                    .map((q) => (
                      <div key={q.href} className="border-t border-ink-100 pt-3">
                        <SmartLink
                          href={q.href}
                          className="inline-block py-2 font-semibold leading-snug text-teal-700 hover:text-teal-800"
                        >
                          {q.title}
                        </SmartLink>
                        <p className="text-[15px] leading-relaxed text-ink-500">{q.summary}</p>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {whitePapers.length > 0 && (
        <section id="white-papers" className="scroll-mt-24 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader
              eyebrow="White papers"
              title="In-depth guides"
              intro="Longer guides you can share with your team or board."
            />
            {whitePapers.map((w) => (
              <div
                key={w.href}
                className="flex flex-wrap items-center gap-10 rounded-2xl border border-ink-100 bg-ink-50 p-8 md:p-10"
              >
                <div className="flex-1 basis-[28rem] space-y-4">
                  <SmallLabel>{w.topic}</SmallLabel>
                  <h3 className="text-2xl md:text-[30px] font-extrabold leading-tight text-ink">
                    {w.title}
                  </h3>
                  <p className="text-[17px] text-ink-700 leading-relaxed">{w.summary}</p>
                  <p className="text-sm text-ink-500">{w.pages} pages · PDF</p>
                  <ButtonLink href={w.href}>Download the PDF</ButtonLink>
                </div>
                <div
                  aria-hidden="true"
                  className="flex aspect-[3/4] w-[260px] shrink-0 flex-col justify-between rounded-lg bg-ink-900 p-7 text-white"
                >
                  <p className="text-xs font-bold tracking-[0.08em] text-teal-200">
                    NASKEN · WHITE PAPER
                  </p>
                  <p className="text-2xl font-extrabold leading-snug">{w.title}</p>
                  <div className="space-y-2">
                    <div className="h-1 w-14 rounded bg-teal-400" />
                    <p className="text-[13px] text-ink-200">nasken.ai</p>
                  </div>
                </div>
              </div>
            ))}
          </Container>
        </section>
      )}

      {blogPosts.length > 0 && (
        <section id="blog" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader eyebrow="Blog" title="Articles" />
            <div className="grid md:grid-cols-3 gap-5">
              {blogPosts.map((post) => (
                <article
                  key={post.href}
                  className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
                >
                  <p className="text-[13px] font-semibold text-teal-700">{post.category}</p>
                  <h3 className="text-[21px] font-bold leading-snug text-ink">
                    <SmartLink href={post.href} className="hover:text-teal-700">
                      {post.title}
                    </SmartLink>
                  </h3>
                  <p className="text-[15px] text-ink-500 leading-relaxed">{post.summary}</p>
                  <p className="mt-auto text-sm text-ink-500">
                    <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
                    {post.readingMinutes} min read
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {podcastEpisodes.length > 0 && (
        <section id="podcast" className="scroll-mt-24 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader
              eyebrow="Podcast"
              title={podcastName || "Podcast"}
              intro="Conversations with people who build, buy and govern AI in healthcare and health insurance."
            />
            <ul className="border-t border-ink-100">
              {podcastEpisodes.map((e) => (
                <li
                  key={e.href}
                  className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-ink-100 py-5"
                >
                  <div className="flex items-center gap-5">
                    <p className="w-24 shrink-0 text-sm font-bold text-teal-700">Episode {e.number}</p>
                    <div>
                      <p className="text-lg font-bold text-ink">{e.title}</p>
                      <p className="text-[15px] text-ink-500">
                        {e.guest}, {e.guestRole} · {e.minutes} min
                      </p>
                    </div>
                  </div>
                  <SmartLink
                    href={e.href}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal-600 px-4 text-[15px] font-semibold text-teal-700 hover:bg-teal-50"
                  >
                    <Play size={14} aria-hidden="true" />
                    Listen
                  </SmartLink>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand
        title="Tell us the outcome you need."
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
