import PageHeader from "@/components/PageHeader";
import ResourceCover from "@/components/ResourceCover";
import ResourceHub, { ResourceAction } from "@/components/ResourceHub";
import { pageMetadata } from "@/components/seo";
import { formatDate, resources, typeLabels } from "@/components/siteData";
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
  // Drawn here on the server, so the browser doesn't download the drawing code.
  const covers = Object.fromEntries(items.map((r) => [r.href, <ResourceCover key={r.href} item={r} />]));

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Plain guides, templates and tools for healthcare AI"
        description="Written from CMS, HHS and state sources. Free to use, no sign-up."
      />

      <section className="py-12 md:py-14">
        <Container className="space-y-14">
          {featured && (
            <div className="group relative grid overflow-hidden rounded-2xl bg-teal-800 lg:grid-cols-2">
              <div className="flex flex-col justify-center gap-4 p-7 md:p-10 lg:order-1">
                <p className="text-[15px] font-bold text-teal-200">
                  Featured {typeLabels[featured.type].one.toLowerCase()}
                </p>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                  {featured.title}
                </h2>
                <p className="text-lg leading-relaxed text-teal-50">{featured.description}</p>
                <div className="flex flex-wrap items-center gap-x-6">
                  <ResourceAction item={featured} stretched className="text-white" />
                  <p className="text-sm text-teal-100">
                    Reviewed {formatDate(featured.lastReviewed)}
                  </p>
                </div>
              </div>
              <ResourceCover item={featured} className="lg:order-2" />
            </div>
          )}

          <div className="space-y-6">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">
              All resources
            </h2>
            <ResourceHub items={items} covers={covers} />
          </div>
        </Container>
      </section>

      <CtaBand title="Need help with one of these?" />
    </>
  );
}
