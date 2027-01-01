import { H2, listClass, QuestionLayout, TextLink } from "@/components/guide";
import { articleMetadata } from "@/components/seo";

const path = "/resources/ai-coverage-denials";

const stateLawHref =
  "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXXII/Chapter176O/Section12";
const cmsFaqHref =
  "https://www.cms.gov/files/document/hpms-memo-faq-coverage-criteria-and-utilization-management-cms-4201-f-02-6-2024-pdf.pdf";
const notFinalizedHref =
  "https://www.federalregister.gov/documents/2025/04/15/2025-06008/medicare-and-medicaid-programs-contract-year-2026-policy-and-technical-changes-to-the-medicare";
const bulletinHref =
  "https://www.mass.gov/doc/bulletin-2024-10-the-use-of-artificial-intelligence-systems-in-insurance-issued-december-9-2024/download";

export const metadata = articleMetadata({
  title: "Can a Health Insurer Use AI to Deny Care?",
  description:
    "What Massachusetts law and Medicare say about AI in coverage decisions, and how an insurer can show that a person decided.",
  path,
  date: "2026-12-25",
});

export default function CoverageDenialsPage() {
  return (
    <QuestionLayout
      path={path}
      title="Can a health insurer use AI to deny care?"
      shortAnswer="AI can help with the work, but it shouldn't make the final decision to deny. For health plans regulated by Massachusetts, a denial on medical grounds has to be made by a person with the right license."
      cta="Using AI in prior authorization?"
      related={[
        { href: "/resources/ai-inventory-template", label: "Free AI inventory template" },
        { href: "/resources/cms-0057-f-deadlines", label: "CMS-0057-F deadlines" },
        { href: "/services", label: "Our services" },
      ]}
    >
      <div className="space-y-4">
        <H2>What does Massachusetts law say?</H2>
        <p>
          For health plans regulated by the state,{" "}
          <TextLink href={stateLawHref}>chapter 176O, section 12</TextLink> says these denials
          must be “made by a person licensed in the appropriate specialty”. The denial letter
          must explain the medical reason, using facts about that patient.
        </p>
        <p>
          This {"doesn't"} cover Medicare Advantage, or employer plans that pay claims
          themselves (self-funded plans). Those mostly follow federal rules.
        </p>
        <p>
          The Division of Insurance adds, in{" "}
          <TextLink href={bulletinHref}>Bulletin 2024-10</TextLink>, that insurance law still
          applies when AI supports a decision. It can ask the insurers it licenses for
          records about the AI they use.
        </p>
      </div>

      <div className="space-y-4">
        <H2>What about Medicare Advantage?</H2>
        <p>
          These plans follow federal rules. In February 2024, the Medicare agency{" "}
          <TextLink href={cmsFaqHref}>told plans</TextLink> that AI may assist, but each
          medical necessity decision must rest on the individual {"patient's"} history, their {"doctor's"}{" "}
          recommendations and the clinical notes. A prediction based only on other patients{" "}
          {"isn't"} enough.
        </p>
        <p>
          The agency later proposed more detailed AI rules for these plans, but{" "}
          <TextLink href={notFinalizedHref}>{"didn't"} adopt them</TextLink> in its 2025 rule.
        </p>
      </div>

      <div className="space-y-4">
        <H2>What can insurers use AI for?</H2>
        <p>These uses leave the decision with a person:</p>
        <ul className={listClass}>
          <li>sorting requests by urgency</li>
          <li>spotting missing documents early, so the provider can send them</li>
          <li>finding the relevant pages in a long medical record</li>
          <li>drafting letters that a reviewer reads and corrects</li>
        </ul>
        <p>
          Some insurers also use AI to approve clear cases quickly. If you do, check a random
          sample regularly.
        </p>
      </div>

      <div className="space-y-4">
        <H2>How can an insurer show that a person decided?</H2>
        <ul className={listClass}>
          <li>
            Record what the AI suggested, who decided, their license, and their reason in their
            own words.
          </li>
          <li>
            Track how often reviewers disagree with the AI. If they never do, the review may be
            a formality.
          </li>
          <li>Look at how long reviews take. A few seconds is hard to defend.</li>
          <li>
            Have a second reviewer recheck a random sample of denials, without seeing what the
            AI said.
          </li>
          <li>
            List the tool in your{" "}
            <TextLink href="/resources/ai-inventory-template">AI inventory</TextLink>.
          </li>
        </ul>
        <p>These are our suggestions, not a legal test.</p>
      </div>

      <div className="space-y-4">
        <H2>What can patients and doctors do after a denial?</H2>
        <p>
          Ask for the specific reason and the criteria used, and follow the appeal steps in the
          letter. You can also ask whether AI was used and who made the decision, although the
          insurer may not have to tell you about the AI.
        </p>
      </div>
    </QuestionLayout>
  );
}
