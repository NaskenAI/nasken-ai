import { H2, listClass, QuestionLayout, TextLink } from "@/components/guide";
import { articleMetadata } from "@/components/seo";

const path = "/resources/what-is-fhir";

const healthItHref = "https://www.healthit.gov/topic/standards-technology/standards/fhir";

export const metadata = articleMetadata({
  title: "What Is FHIR? A Plain-English Answer",
  description:
    "What FHIR means, how it works, how it differs from older HL7 messages, and what a clinic or insurer needs to do about it.",
  path,
  date: "2026-12-25",
});

export default function WhatIsFhirPage() {
  return (
    <QuestionLayout
      path={path}
      title="What is FHIR?"
      shortAnswer="FHIR, said like “fire”, is a shared way for health computer systems to ask each other for information and understand the answer."
      cta="Need systems to share data?"
      related={[
        { href: "/resources/cms-0057-f-deadlines", label: "CMS-0057-F deadlines" },
        { href: "/services#data-engineering", label: "Data engineering and integration" },
        {
          href: "/resources/choose-healthcare-ai-consultant",
          label: "How to choose a consultant",
        },
      ]}
    >
      <div className="space-y-4">
        <H2>What does it stand for?</H2>
        <p>
          Fast Healthcare Interoperability Resources. “Interoperability” means different
          systems working together. FHIR is <TextLink href={healthItHref}>published by HL7</TextLink>
          , an organization that sets standards for health data.
        </p>
      </div>

      <div className="space-y-4">
        <H2>How does it work?</H2>
        <p>
          FHIR splits health information into small pieces called resources, such as a patient,
          a medicine, a lab result or an appointment. Each kind has the same labeled fields
          everywhere, like a form that every clinic fills in the same way.
        </p>
        <p>
          One system can then ask another, over a secure internet connection, for just the
          piece it needs. For example, a new clinic can ask for a {"patient's"} list of
          medicines without receiving the whole record.
        </p>
      </div>

      <div className="space-y-4">
        <H2>How is it different from older HL7 messages?</H2>
        <p>
          Older HL7 messages are usually sent when something happens, such as a patient being
          admitted. With FHIR, a system can also ask a question whenever it needs to. Many
          hospitals use both, so new projects often have to translate between them.
        </p>
      </div>

      <div className="space-y-4">
        <H2>Who has to use it?</H2>
        <p>
          Many health insurers do. A federal rule requires Medicare Advantage, Medicaid and some
          marketplace plans to share data through FHIR connections from 2027. See{" "}
          <TextLink href="/resources/cms-0057-f-deadlines">the dates for each plan type</TextLink>.
        </p>
      </div>

      <div className="space-y-4">
        <H2>Does it fix bad data?</H2>
        <p>
          No. FHIR moves whatever is there. If a date is missing or a code is wrong, it arrives
          missing or wrong. Check the data before and after you move it.
        </p>
      </div>

      <div className="space-y-4">
        <H2>Does it keep data private?</H2>
        <p>
          Not by itself. FHIR says how to arrange and request data. Who can see it depends on
          the sign-in, permission and security controls you put around it.
        </p>
      </div>

      <div className="space-y-4">
        <H2>What should a small clinic do?</H2>
        <p>Usually nothing technical. Ask the company behind your health record system:</p>
        <ul className={listClass}>
          <li>Do you support FHIR, and which version?</li>
          <li>Which information can other systems read, and can they write any back?</li>
          <li>What does it cost?</li>
          <li>Who approves a new app before it connects?</li>
        </ul>
      </div>
    </QuestionLayout>
  );
}
