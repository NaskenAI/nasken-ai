import PageHeader from "@/components/PageHeader";
import ResourceHub, { ResourceAction, ResourceMeta } from "@/components/ResourceHub";
import { pageMetadata } from "@/components/seo";
import { resources, typeLabels } from "@/components/siteData";
import { Container, CtaBand } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Healthcare AI Guides, Templates and Tools — Nasken",
  description:
    "Plain guides, templates and tools for healthcare AI, written from CMS, HHS and state sources. Free to use, no sign-up.",
  path: "/resources",
});

export default function ResourcesPage() {
  // Newest review first. Items with the same date keep their order in the data.
  const items = [...resources].sort((a, b) => b.lastReviewed.localeCompare(a.lastReviewed));
  const featured = items.find((r) => r.featured);

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Plain guides, templates and tools for healthcare AI"
        description="Written from CMS, HHS and state sources. Free to use, no sign-up."
      />

      <section className="py-14 md:py-16">
        <Container className="space-y-14">
          {featured && (
            <div className="grid items-end gap-6 rounded-xl border border-teal-100 bg-teal-50 p-7 md:p-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-3xl space-y-3">
                <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-teal-700">
                  Featured {typeLabels[featured.type].one.toLowerCase()}
                </p>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">
                  {featured.title}
                </h2>
                <p className="text-lg leading-relaxed text-ink-700">{featured.description}</p>
                <ResourceMeta item={featured} />
              </div>
              <ResourceAction item={featured} />
            </div>
          )}

          <div className="space-y-6">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">
              All resources
            </h2>
            <ResourceHub items={items} />
          </div>
        </Container>
      </section>

      <CtaBand title="Need help with one of these?" />
    </>
  );
}
