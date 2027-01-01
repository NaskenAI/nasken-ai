import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { TextLink } from "@/components/guide";
import { pageMetadata } from "@/components/seo";
import { securityPractices } from "@/components/siteData";
import { ArrowLink, Container, CtaBand } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Security and Data — Nasken",
  description:
    "Where client data is kept, who can reach it, the agreements we sign and the certifications we don't hold yet.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Security and data"
        title="How we handle your data"
        description="Where client data is kept, who can reach it and what we sign before work begins."
      />

      <section className="py-16 md:py-20">
        <Container className="space-y-10">
          <dl className="max-w-4xl divide-y divide-ink-100">
            {securityPractices.map((p) => (
              <div key={p.title} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[16rem_1fr]">
                <dt className="text-lg font-bold text-ink">{p.title}</dt>
                <dd className="text-base leading-relaxed text-ink-700">{p.text}</dd>
              </div>
            ))}
            {company.securityContact && (
              <div className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[16rem_1fr]">
                <dt className="text-lg font-bold text-ink">Report a security incident</dt>
                <dd className="text-base leading-relaxed text-ink-700">
                  Email{" "}
                  <TextLink href={`mailto:${company.securityContact}`}>
                    {company.securityContact}
                  </TextLink>
                  .
                </dd>
              </div>
            )}
          </dl>
          <div className="flex flex-col items-start">
            <ArrowLink href="/ai-use">How we use AI</ArrowLink>
            <ArrowLink href="/privacy">Privacy policy for this website</ArrowLink>
          </div>
        </Container>
      </section>

      <CtaBand title="Have a security question?" />
    </>
  );
}
