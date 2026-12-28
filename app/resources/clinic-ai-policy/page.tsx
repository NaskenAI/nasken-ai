import {
  DownloadButton,
  GuideTable,
  H2,
  listClass,
  QuestionLayout,
  TextLink,
} from "@/components/guide";
import { articleMetadata } from "@/components/seo";

const path = "/resources/clinic-ai-policy";
const templateHref = "/templates/ai-policy-template-for-clinics.docx";

const section1557Href =
  "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-92/subpart-C/section-92.210";
const agHref = "https://www.mass.gov/doc/ago-ai-advisory-41624/download";

export const metadata = articleMetadata({
  title: "What Should a Clinic's AI Policy Say?",
  description:
    "Eight short sections for a clinic's AI policy, the rules it should reflect in Massachusetts, and a free two-page Word template.",
  path,
  date: "2026-12-25",
});

const sections = [
  [
    "Approved tools",
    "“Staff may use only the AI tools on this list. Ask the practice manager to add one.”",
  ],
  [
    "Patient information",
    "“Enter patient information only in tools marked ‘approved for patient information’.”",
  ],
  ["Checking", "“The person who uses the AI checks its work and is responsible for it.”"],
  [
    "Limits",
    "“AI doesn't make a diagnosis, change a medicine or refuse a patient care by itself.”",
  ],
  ["Telling patients", "“Ask everyone in the visit before an AI scribe starts.”"],
  [
    "Buying",
    "“Before we buy an AI tool, we check the contract, the privacy terms and how it was tested.”",
  ],
  [
    "Problems",
    "“Report a wrong or harmful AI result, or a privacy mistake, to [name] the same day.”",
  ],
  ["Owner", "“[Name] looks after this policy and reviews it every year.”"],
];

export default function ClinicPolicyPage() {
  return (
    <QuestionLayout
      path={path}
      title="What should a clinic's AI policy say?"
      shortAnswer="One or two pages are enough: which tools staff can use, what information can go into them, who checks the results, and whom to tell when something goes wrong."
      cta="Want a second pair of eyes on your policy?"
      related={[
        {
          href: "/resources/chatgpt-patient-information",
          label: "ChatGPT and patient information",
        },
        {
          href: "/resources/ai-scribe-patient-consent-massachusetts",
          label: "AI scribes and patient agreement",
        },
        { href: "/services#ai-governance", label: "AI readiness and governance" },
      ]}
    >
      <div className="space-y-4">
        <H2>What should it cover?</H2>
        <p>Eight short sections. The wording is an example, so change it to fit your clinic.</p>
        <GuideTable head={["Section", "Example wording"]} rows={sections} />
        <p>
          The free template covers all eight in two pages, with a table for your approved tools.
          It is a Word file, with the parts to fill in marked in yellow.
        </p>
        <DownloadButton href={templateHref} label="Download the template" />
      </div>

      <div className="space-y-4">
        <H2>Does a small clinic need one?</H2>
        <p>
          Yes, if anyone on the team uses AI. Staff may already be using it on their phones, or
          inside software you bought for something else. A single clear page is better than a
          long policy that nobody reads.
        </p>
      </div>

      <div className="space-y-4">
        <H2>How do we start?</H2>
        <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-teal-700">
          <li className="pl-1">
            Ask everyone which AI tools they use now. Make it clear that nobody is in trouble.
          </li>
          <li className="pl-1">
            Decide which tools can stay, and which are safe for patient information.
          </li>
          <li className="pl-1">Fill in the eight sections above.</li>
          <li className="pl-1">Go through it at a staff meeting, using real examples.</li>
        </ol>
      </div>

      <div className="space-y-4">
        <H2>Which rules should it reflect?</H2>
        <ul className={listClass}>
          <li>
            <strong className="text-ink">HIPAA.</strong> A tool that handles patient
            information needs{" "}
            <TextLink href="/resources/chatgpt-patient-information">
              a signed agreement with the company
            </TextLink>
            .
          </li>
          <li>
            <strong className="text-ink">The Massachusetts recording law.</strong>{" "}
            <TextLink href="/resources/ai-scribe-patient-consent-massachusetts">
              No secret recording
            </TextLink>
            , which includes AI scribes.
          </li>
          <li>
            <strong className="text-ink">Federal discrimination rules.</strong> Clinics that
            receive federal funding must make reasonable efforts to find tools that use race,
            sex, age, disability and similar details to support care decisions, and to reduce
            the risk of discrimination. This part of the{" "}
            <TextLink href={section1557Href}>Section 1557 rule</TextLink>, 45 CFR 92.210, has
            applied since May 1, 2025.
          </li>
          <li>
            <strong className="text-ink">State consumer protection law.</strong> The{" "}
            <TextLink href={agHref}>Attorney {"General's"} advisory</TextLink> says existing
            Massachusetts laws apply to AI, including for the organizations that use it.
          </li>
        </ul>
      </div>

      <div className="space-y-4">
        <H2>How often should we review it?</H2>
        <p>
          Once a year, and whenever you add a tool, a vendor changes its terms, or something
          goes wrong.
        </p>
      </div>
    </QuestionLayout>
  );
}
