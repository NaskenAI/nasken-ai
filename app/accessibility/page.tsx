import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { H2, TextLink } from "@/components/guide";
import { pageMetadata } from "@/components/seo";
import { Container } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Accessibility | Nasken",
  description:
    "The accessibility standard this website targets, the standard we build client software to, and how to report a problem.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Accessibility"
        title="Accessibility"
        description="We want everyone to be able to use this website and the software we build."
      />
      <section className="py-14 md:py-16">
        <Container className="space-y-10 text-[17px] leading-relaxed text-ink-700">
          <div className="max-w-3xl space-y-4">
            <H2>This website</H2>
            <p>
              This website targets the{" "}
              <TextLink href="https://www.w3.org/TR/WCAG21/">
                Web Content Accessibility Guidelines (WCAG) 2.1
              </TextLink>
              , level AA.
            </p>
          </div>
          <div className="max-w-3xl space-y-4">
            <H2>Software we deliver</H2>
            <p>Software we deliver to clients is built to WCAG 2.1 AA.</p>
          </div>
          <div className="max-w-3xl space-y-4">
            <H2>Report a problem</H2>
            <p>
              If something on this website is hard to use, email{" "}
              <TextLink href={`mailto:${company.email}`}>{company.email}</TextLink>. Tell us the
              page, what went wrong, and the browser or assistive technology you use. We reply
              within 1–2 business days.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
