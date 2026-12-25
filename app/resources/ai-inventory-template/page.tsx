import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import {
  DownloadButton,
  GuideLayout,
  GuideTable,
  H2,
  listClass,
  TextLink,
} from "@/components/guide";
import { shareImage } from "@/components/seo";
import { CtaBand } from "@/components/ui";

const title = "AI Inventory Template for Massachusetts Health Insurers";

const description =
  "Free AI inventory spreadsheet for Massachusetts health insurers, mapped to Division of Insurance Bulletin 2024-10 and the NAIC's AI supplement.";

const templateHref =
  "/templates/ai-inventory-template-massachusetts-health-insurers.xlsx";

// Checked against these official documents on December 25, 2026. Recheck them
// before changing any statement about what a regulator may ask for.
const bulletinHref =
  "https://www.mass.gov/doc/bulletin-2024-10-the-use-of-artificial-intelligence-systems-in-insurance-issued-december-9-2024/download";
const supplementHref =
  "https://content.naic.org/sites/default/files/inline-files/ai-risk-evaluation-supplement-v7.0-clean-for-adoption.pdf";
const adoptionHref =
  "https://www.stblaw.com/insurance-regulatory-update-naic-2026-fall-national-meeting/";
const pilotHref =
  "https://content.naic.org/sites/default/files/national_meeting/materials-big-data-ai-wg081326.pdf";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.nasken.ai/resources/ai-inventory-template" },
  openGraph: {
    title,
    description,
    url: "https://www.nasken.ai/resources/ai-inventory-template",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "article",
    publishedTime: "2026-12-25",
  },
};

const whatToRecord = [
  {
    what: "What the AI does, its type and its owner",
    why: "This is the inventory and description itself",
    ref: "Section 4, item 1.3(c)(i)",
  },
  {
    what: "Effect on consumers and harm if it is wrong",
    why: "Controls should match the possible harm",
    ref: "Section 4, item 1.1(d)",
  },
  {
    what: "How often a person reviews the output",
    why: "Human involvement is one of the factors for setting controls",
    ref: "Section 3",
  },
  {
    what: "Whether consumers are told AI is used",
    why: "The written program should cover notice to affected consumers",
    ref: "Section 3, guideline 1.9",
  },
  {
    what: "Data used and where it comes from",
    why: "The Division may ask about data sources, lineage and quality",
    ref: "Section 4, items 1.3(b) and 1.3(c)(ii)",
  },
  {
    what: "Test date and results, and known limits",
    why: "The Division may ask for testing and audit records; this points to them",
    ref: "Section 4, items 1.3(c)(ii) and 1.3(d)",
  },
  {
    what: "Vendor name, linked to its due diligence and contract",
    why: "Third-party AI is examined as well",
    ref: "Section 4, items 1.2 and 2.1 to 2.4",
  },
];

const steps = [
  {
    title: "Ask every team, not just IT.",
    text: "Claims, utilization review, marketing, fraud and member services may each use AI. Include AI features inside software you already have.",
  },
  {
    title: "Describe each use in one or two plain sentences.",
    text: "Say what the AI produces and who acts on it. “Sorts requests by urgency; a clinical reviewer decides” is enough.",
  },
  {
    title: "Rate the effect on consumers, the possible harm and the human review.",
    text: "Do this with the business owner, because the technical team may not see the effect on members.",
  },
  {
    title: "Record the last test.",
    text: "If there wasn't one, leave the date blank. The blanks show you where to start.",
  },
  {
    title: "Point to the records.",
    text: "Note where each test report, approval and policy is kept, so nobody has to search for it during an examination.",
  },
  {
    title: "Set a review date for every row.",
    text: "Update the row sooner if the model, its data or its use changes.",
  },
];

export default function AiInventoryTemplatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Guide and free template"
        title="AI inventory template for Massachusetts health insurers"
        description="If the Massachusetts Division of Insurance examines how you use AI, it can ask for a list of the models and AI systems behind decisions that could harm consumers. This free template helps you build that list."
      />

      <GuideLayout
        path="/resources/ai-inventory-template"
        card={{
          title: "AI inventory spreadsheet",
          text: "Excel file with formulas, lists and made-up examples. No sign-up.",
          href: templateHref,
          button: "Download the template",
          date: "2026-12-25",
          dateLabel: "December 25, 2026",
        }}
      >
        <div className="space-y-4">
          <H2>What the Division can ask for</H2>
          <p>
            <TextLink href={bulletinHref}>Bulletin 2024-10</TextLink>, issued in
            December 2024, covers insurers authorized in Massachusetts, including
            health plans. It expects them to keep a written program for using AI
            responsibly. In an investigation or market conduct action, Section 4
            says the Division may ask for:
          </p>
          <ul className={listClass}>
            <li>the written program, and evidence that it was adopted (item 1.1)</li>
            <li>
              inventories and descriptions of the predictive models and AI systems
              behind decisions that could lead to an adverse consumer outcome (item
              1.3(c)(i))
            </li>
            <li>
              validation, testing and audit records, including checks for model drift
              (item 1.3(d))
            </li>
            <li>
              due diligence, contracts and audits for AI bought from vendors (items
              2.1 to 2.4)
            </li>
          </ul>
          <p>
            An “adverse consumer outcome” is a decision that harms a consumer and
            breaks the insurance standards that apply to it.
          </p>
          <p>
            The Division can ask these questions even if you have no written program.
            The bulletin {"doesn't"} prescribe a format, and insurers may show
            compliance in other ways. This page is general information, not legal
            advice.
          </p>
        </div>

        <div className="space-y-4">
          <H2>What to record for each AI use</H2>
          <p>
            Use one row for each use, not each product. A single tool used for claims
            and for member questions is two rows.
          </p>
          <GuideTable
            head={["What to record", "Why it matters", "Bulletin reference"]}
            rows={whatToRecord.map((r) => [r.what, r.why, r.ref])}
          />
          <p>
            The template also gives each row a review priority. It follows the harm
            rating, and goes up to High when AI makes the decision and a person{" "}
            {"doesn't"} check every case. The rule and the harm levels are{" "}
            {"Nasken's"} suggestion, not the {"bulletin's"}, so change them to suit
            your program. The bulletin defines harm to consumers as economic harm; for
            a health plan, we suggest counting harm to care too.
          </p>
        </div>

        <div className="space-y-4">
          <H2>How to fill it in</H2>
          <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-teal-700">
            {steps.map((s) => (
              <li key={s.title} className="pl-1">
                <strong className="text-ink">{s.title}</strong> {s.text}
              </li>
            ))}
          </ol>
          <p>
            Start with the rows marked High, and build a complete file for those first.
          </p>
        </div>

        <div className="space-y-4">
          <H2>AI you buy from vendors</H2>
          <p>
            Buying AI {"doesn't"} move the responsibility to the vendor. The{" "}
            {"bulletin's"} guidelines cover AI systems whether you build them or a
            third party does, and Section 4 has its own list for third-party AI. For
            each vendor, collect:
          </p>
          <ul className={listClass}>
            <li>your due diligence on the vendor and its data or models (item 2.1)</li>
            <li>
              the signed contract, including terms on warranties, data security and
              privacy, data sourcing, and cooperating with regulators (item 2.2)
            </li>
            <li>audits or written confirmations that the vendor complies (item 2.3)</li>
            <li>validation, testing and drift records for its product (item 2.4)</li>
          </ul>
          <p>
            If a vendor {"won't"} share test records, write that down, along with any
            tests you ran yourself.
          </p>
        </div>

        <div className="space-y-4">
          <H2>{"The NAIC's new examination supplement"}</H2>
          <p>
            State insurance regulators now have a shared set of questions about{" "}
            {"insurers'"} AI. On December 14, 2026, the National Association of
            Insurance Commissioners (NAIC){" "}
            <TextLink href={adoptionHref}>adopted</TextLink> its{" "}
            <TextLink href={supplementHref}>AI Risk Evaluation Supplement</TextLink>,
            version 7.0. Each state chooses whether to use it. Massachusetts{" "}
            {"wasn't"} one of the <TextLink href={pilotHref}>12 pilot states</TextLink>.
          </p>
          <p>
            The supplement starts with an inventory. Exhibit A asks how many AI systems
            an insurer uses in each area, including utilization management and prior
            authorization. Exhibit C asks about each model the insurer rates as
            high-risk, such as its version, start date, limits and last test.
          </p>
          <p>
            The template covers most of the questions in those two exhibits. It leaves
            out whether you can change a {"vendor's"} model, effects on financial
            statements, the legal compliance review, any regulatory action, and the
            detailed data list in Exhibit D.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Get the template</H2>
          <p>
            The template is a spreadsheet, free to use and change. It has five tabs:
            instructions, the AI inventory, a column guide, vendor AI, and an evidence
            checklist based on Section 4. The example rows are made up.
          </p>
          <DownloadButton href={templateHref} label="Download the template" />
          <p>
            Nasken is a Boston firm that helps healthcare providers, health tech
            companies and health insurers choose, build and govern AI. Work usually
            starts with a two-week, fixed-fee assessment that ends in a ranked findings
            report and a roadmap. We help you prepare; we {"don't"} certify compliance.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Sources</H2>
          <ul className={listClass}>
            <li>
              <TextLink href={bulletinHref}>
                Bulletin 2024-10, The Use of Artificial Intelligence Systems in Insurance
              </TextLink>
              , Massachusetts Division of Insurance, December 9, 2024. The Division says
              it may revise the bulletin, so check for a newer version before you rely
              on this page.
            </li>
            <li>
              <TextLink href={supplementHref}>
                AI Risk Evaluation Supplement, version 7.0
              </TextLink>
              , NAIC, 2026.
            </li>
          </ul>
        </div>
      </GuideLayout>

      <CtaBand
        title="Need help building your inventory?"
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
