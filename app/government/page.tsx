import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { pageMetadata } from "@/components/seo";
import {
  competencies,
  credentials,
  founder,
  partnerPrograms,
  projects,
  registrations,
  teamStatement,
} from "@/components/siteData";
import {
  ArrowLink,
  bookingLabel,
  BulletList,
  ButtonLink,
  Container,
  FactList,
  SectionHeader,
  SmallLabel,
} from "@/components/ui";

export const metadata = pageMetadata({
  title: "For Government and Prime Contractors — Nasken",
  description:
    "Nasken Inc. registrations, core work, projects and contact details for government buyers and prime contractors. Active in SAM.gov.",
  path: "/government",
});

export default function GovernmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Government"
        title="For government and prime contractors"
        description={`${company.legalName} does AI and data engineering for healthcare and public health. ${company.serviceArea}, as a prime contractor, subcontractor or teaming partner.`}
      />

      <section className="py-16 md:py-20">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">
              Company and registrations
            </h2>
            <FactList facts={registrations} />
          </div>
          <aside className="space-y-4 rounded-xl border border-ink-100 bg-ink-50 p-7 lg:col-span-5">
            <SmallLabel>Contact</SmallLabel>
            <p className="text-lg font-bold text-ink">
              {founder.name}, {founder.role}
            </p>
            <p className="text-base text-ink-700">
              <a
                href={`mailto:${company.contractEmail}`}
                className="inline-flex min-h-11 items-center font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800"
              >
                {company.contractEmail}
              </a>
              {company.phone && <span className="block">{company.phone}</span>}
            </p>
            <ButtonLink href={company.booking}>{bookingLabel}</ButtonLink>
            <div className="border-t border-ink-100 pt-2">
              <ArrowLink href="/government/capability-statement">
                One-page capability statement
              </ArrowLink>
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <SectionHeader title="What we do" />
            <BulletList items={competencies} />
            <ArrowLink href="/services">Service details</ArrowLink>
          </div>
          <div className="space-y-5">
            <SectionHeader title="Projects" />
            <p className="text-base leading-relaxed text-ink-700">
              Three small projects, each live and in daily use.
            </p>
            <BulletList items={projects.map((p) => p.title)} />
            <ArrowLink href="/services#work-delivered">{"Work we've delivered"}</ArrowLink>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <SectionHeader title="Who leads the work" />
            <p className="text-base leading-relaxed text-ink-700">{teamStatement}</p>
            <p className="text-base font-bold text-ink">
              {founder.name}, {founder.role}
            </p>
            <BulletList items={credentials.map((c) => c.text)} />
          </div>
          <div className="space-y-10">
            <div className="space-y-5">
              <SectionHeader title="Partner programs" />
              <p className="text-base leading-relaxed text-ink-700">Nasken is a member of:</p>
              <BulletList items={partnerPrograms} />
            </div>
            <div className="space-y-5">
              <SectionHeader title="Security and accessibility" />
              <p className="text-base leading-relaxed text-ink-700">
                How we handle client data, and the accessibility standard we build to.
              </p>
              <div className="flex flex-col items-start">
                <ArrowLink href="/security">Security and data</ArrowLink>
                <ArrowLink href="/accessibility">Accessibility</ArrowLink>
                <ArrowLink href="/ai-use">How we use AI</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
