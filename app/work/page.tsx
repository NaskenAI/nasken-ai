import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { products } from "@/components/productsData";
import { caseStudies, publicComments } from "@/components/workData";
import {
  ArrowLink,
  ButtonLink,
  Container,
  CtaBand,
  SectionHeader,
  SmallLabel,
} from "@/components/ui";

const description =
  "Nasken's work in healthcare AI and data engineering, including open-source code published on GitHub.";

export const metadata: Metadata = {
  title: "Healthcare AI and Data Engineering Work — Nasken AI",
  description,
  alternates: { canonical: "https://www.nasken.ai/work" },
  openGraph: {
    title: "Healthcare AI and Data Engineering Work — Nasken AI",
    description,
    url: "https://www.nasken.ai/work",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

// Joins ["a", "b", "c"] as "a, b and c".
const listToText = (items: string[]) =>
  items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

export default function WorkPage() {
  const openSource = products.filter((p) => p.openSource);

  // Sections with no entries are left out, and so are their links.
  const sections = [
    caseStudies.length > 0 && {
      href: "#case-studies",
      label: "Case studies",
      phrase: "client case studies",
    },
    { href: "#open-source", label: "Open source", phrase: "our open-source code" },
    publicComments.length > 0 && {
      href: "#public-comments",
      label: "Public comments",
      phrase: "our public comments on federal health rules",
    },
  ].filter((s): s is { href: string; label: string; phrase: string } => Boolean(s));

  const intro = listToText(sections.map((s) => s.phrase));

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Our work"
        description={`${intro.charAt(0).toUpperCase()}${intro.slice(1)}.`}
        links={sections.map(({ href, label }) => ({ href, label }))}
      />

      {caseStudies.length > 0 && (
        <section id="case-studies" className="scroll-mt-24 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader
              eyebrow="Case studies"
              title="Client work"
              intro="Published with each client's permission."
            />
            <div className="grid md:grid-cols-2 gap-5">
              {caseStudies.map((c) => (
                <article
                  key={c.headline}
                  className="flex flex-col gap-4 rounded-xl border border-ink-100 bg-ink-50 p-7"
                >
                  <p className="text-[13px] font-semibold text-teal-700">
                    {c.organizationType} · {c.service}
                  </p>
                  <h3 className="text-[22px] font-bold text-ink leading-snug">{c.headline}</h3>
                  <dl className="space-y-3">
                    {[
                      ["Problem", c.problem],
                      ["What we did", c.whatWeDid],
                      ["Result", c.result],
                    ].map(([label, text]) => (
                      <div key={label}>
                        <dt>
                          <SmallLabel>{label}</SmallLabel>
                        </dt>
                        <dd className="mt-1 text-base text-ink leading-relaxed">{text}</dd>
                      </div>
                    ))}
                  </dl>
                  {c.href && <ArrowLink href={c.href}>Read the case study</ArrowLink>}
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section id="open-source" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader
            eyebrow="Open source"
            title="Code you can read"
            intro="Published on GitHub under NaskenAI."
            link={{ href: company.github, label: "All repositories on GitHub" }}
          />
          {openSource.map((p) => {
            const repo = p.actions.find((a) => a.href.includes("github.com"));
            return (
              <div
                key={p.slug}
                className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-xl border border-ink-100 bg-white p-7"
              >
                <div className="max-w-2xl space-y-2">
                  <p className="text-[13px] font-semibold text-ink-500">
                    {p.area} · {p.chips.filter((c) => c.label !== "Open source").map((c) => c.label).join(" · ")}
                  </p>
                  <h3 className="text-[22px] font-bold text-ink">{p.name}</h3>
                  <p className="text-base text-ink-700 leading-relaxed">{p.homeDescription}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {repo && (
                    <ButtonLink href={repo.href} size="sm">
                      View on GitHub
                    </ButtonLink>
                  )}
                  <ArrowLink href={`/products#${p.slug}`}>Product details</ArrowLink>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      {publicComments.length > 0 && (
        <section id="public-comments" className="scroll-mt-24 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader
              eyebrow="Public comments"
              title="Comments on federal health rules"
              intro="Formal comments submitted to federal agencies on proposed health rules."
            />
            <ul className="border-t border-ink-100">
              {publicComments.map((c) => (
                <li
                  key={c.href}
                  className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-ink-100 py-5"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-ink-500">
                      {c.agency} · {c.date}
                    </p>
                    <p className="text-lg font-bold text-ink">{c.title}</p>
                  </div>
                  <ArrowLink href={c.href}>Read the comment</ArrowLink>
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
