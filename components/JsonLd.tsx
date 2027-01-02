import { company } from "@/components/company";
import { projectPath, scribecheck, type BuildProject } from "@/components/projectsData";
import { siteDescription } from "@/components/seo";
import { founder, partnerPrograms } from "@/components/siteData";

// Structured data (schema.org), built from company.ts and siteData.ts. It adds
// nothing the pages don't say.

const orgId = "https://www.nasken.ai/#organization";
const personId = "https://www.nasken.ai/about#founder";

const organization = {
  "@id": orgId,
  name: "Nasken",
  legalName: company.legalName,
  url: "https://www.nasken.ai",
  logo: "https://www.nasken.ai/logo.svg",
  email: company.email,
  description: siteDescription,
  foundingDate: "2025-07-23",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Boston",
    addressRegion: "MA",
    addressCountry: "US",
  },
  areaServed: { "@type": "Country", name: "United States" },
  sameAs: [company.linkedin, company.github],
};

const person = {
  "@type": "Person",
  "@id": personId,
  name: founder.name,
  alternateName: founder.shortName,
  jobTitle: "Founder and CEO",
  worksFor: { "@id": orgId },
  sameAs: [founder.linkedin],
};

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }),
      }}
    />
  );
}

// Home page.
export function BusinessJsonLd() {
  return (
    <JsonLd
      data={{
        "@type": ["Organization", "ProfessionalService"],
        ...organization,
        founder: { "@type": "Person", name: founder.name, sameAs: founder.linkedin },
      }}
    />
  );
}

// /about.
export function AboutJsonLd() {
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "Organization",
            ...organization,
            founder: { "@id": personId },
            memberOf: partnerPrograms.map((name) => ({ "@type": "ProgramMembership", programName: name })),
          },
          person,
        ],
      }}
    />
  );
}

// Project pages. Only released code is described as software.
export function ProjectJsonLd({ project }: { project: BuildProject }) {
  const site = "https://www.nasken.ai";
  const url = `${site}${projectPath(project.slug)}`;
  const crumbs = [
    { name: "Home", item: site },
    { name: "Projects", item: `${site}/projects` },
    { name: project.name, item: url },
  ];
  return (
    <>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
        }}
      />
      {project.slug === scribecheck.name && (
        <JsonLd
          data={{
            "@type": "SoftwareSourceCode",
            name: project.name,
            description: project.metaDescription,
            url,
            codeRepository: scribecheck.github,
            programmingLanguage: "Python",
            license: "https://www.apache.org/licenses/LICENSE-2.0",
            author: { "@type": "Organization", "@id": orgId, name: "Nasken" },
          }}
        />
      )}
    </>
  );
}
