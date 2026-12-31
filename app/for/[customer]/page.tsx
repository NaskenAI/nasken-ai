import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AgencyQuestions from "@/components/AgencyQuestions";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { customers } from "@/components/customersData";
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

// One page per entry in customersData.ts; any other address is a 404.
export const dynamicParams = false;

type Props = { params: { customer: string } };

export function generateStaticParams() {
  return customers.map((c) => ({ customer: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = customers.find((x) => x.slug === params.customer);
  if (!c) return {};
  const url = `https://www.nasken.ai/for/${c.slug}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url,
      siteName: "Nasken AI",
      images: [shareImage],
      type: "website",
    },
  };
}

export default function CustomerPage({ params }: Props) {
  const c = customers.find((x) => x.slug === params.customer);
  if (!c) notFound();

  return (
    <>
      <PageHeader eyebrow="Who we help" title={c.title} description={c.intro} />

      {/* Signs */}
      <section className="py-16 md:py-20">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-[34px]">
              When to call us
            </h2>
            <ul className="space-y-3">
              {c.signs.map((s) => (
                <li
                  key={s}
                  className="border-l-[3px] border-teal-500 pl-4 text-lg leading-relaxed text-ink-700"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <aside className="space-y-4 rounded-xl border border-ink-100 bg-ink-50 p-7 lg:col-span-5">
            <SmallLabel>Talk it through</SmallLabel>
            <p className="text-lg font-bold text-ink">30 minutes, free, with our founder</p>
            <p className="text-[15px] leading-relaxed text-ink-500">
              Tell us the problem. If we are not the right people, we will say so.
            </p>
            <ButtonLink href={company.booking}>Book a 30-minute call</ButtonLink>
            <div className="border-t border-ink-100 pt-4">
              <SmallLabel>Read first</SmallLabel>
              <div className="flex flex-col items-start gap-1 pt-1">
                {c.reading.map((r) => (
                  <ArrowLink key={r.href} href={r.href}>
                    {r.label}
                  </ArrowLink>
                ))}
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {/* Projects */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Where to start"
            title="Three projects to start with"
            intro="Pick one. Each has a clear end, so you can see how we work before doing more."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {c.projects.map((p) => (
              <div
                key={p.title}
                className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
              >
                <h3 className="text-xl font-bold text-ink">{p.title}</h3>
                <p className="text-base leading-relaxed text-ink-700">{p.text}</p>
                <p className="pt-1 text-sm font-bold text-ink">You get</p>
                <BulletList items={p.youGet} />
                {p.link && (
                  <div className="mt-auto">
                    <ArrowLink href={p.link.href}>{p.link.label}</ArrowLink>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="How it works"
            title="From first call to finished work"
            link={{ href: "/assessment", label: "About the two-week assessment" }}
          />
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

      {/* Free tools */}
      <section className="border-t border-ink-100 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader
            eyebrow="Free tools"
            title="Templates to start with"
            intro="Free to download and change. No sign-up, and no need to call us first."
            link={{ href: "/resources", label: "All guides and templates" }}
          />
          <div
            className={`grid gap-5 sm:grid-cols-2 ${
              c.tools.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            }`}
          >
            {c.tools.map((t) => (
              <div
                key={t.href}
                className="flex flex-col gap-2 rounded-xl border border-ink-100 bg-white p-6"
              >
                <h3 className="text-lg font-bold text-ink">{t.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink-500">{t.text}</p>
                <div className="mt-auto">
                  <ArrowLink href={t.href}>
                    Get it free<span className="sr-only">: {t.title}</span>
                  </ArrowLink>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Questions */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader eyebrow="Before you call" title="Common questions" />
          <dl className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {c.faqs.map((f) => (
              <div key={f.q} className="space-y-2">
                <dt className="text-lg font-bold text-ink">{f.q}</dt>
                <dd className="text-base leading-relaxed text-ink-700">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <AgencyQuestions />

      <CtaBand
        title="Tell us what is slowing you down."
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
