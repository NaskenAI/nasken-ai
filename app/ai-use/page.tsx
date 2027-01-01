import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { H2, TextLink } from "@/components/guide";
import { pageMetadata } from "@/components/seo";
import { modelProviders } from "@/components/siteData";
import { Container } from "@/components/ui";

export const metadata = pageMetadata({
  title: "How We Use AI — Nasken",
  description:
    "The AI model providers we build on, who reviews AI output, what happens to client data, and how logging and retention are set.",
  path: "/ai-use",
});

export default function AiUsePage() {
  return (
    <>
      <PageHeader
        eyebrow="AI use"
        title="How we use AI"
        description="What we build on, who checks the output and what happens to client data."
      />
      <section className="py-14 md:py-16">
        <Container className="space-y-10 text-[17px] leading-relaxed text-ink-700">
          <div className="max-w-3xl space-y-4">
            <H2>Model providers</H2>
            <p>We build on models from {modelProviders.join(" and ")}.</p>
          </div>
          <div className="max-w-3xl space-y-4">
            <H2>Client data and training</H2>
            <p>Client data is not used to train third-party models.</p>
          </div>
          <div className="max-w-3xl space-y-4">
            <H2>Human review</H2>
            <p>A person reviews AI output.</p>
          </div>
          <div className="max-w-3xl space-y-4">
            <H2>Logging and retention</H2>
            <p>What is logged, and how long it is kept, follows each contract.</p>
          </div>
          <p className="max-w-3xl">
            See also <TextLink href="/security">how we handle your data</TextLink>. Questions? Email{" "}
            <TextLink href={`mailto:${company.email}`}>{company.email}</TextLink>.
          </p>
        </Container>
      </section>
    </>
  );
}
