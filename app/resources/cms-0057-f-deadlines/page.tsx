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

const title = "CMS-0057-F Deadlines by Plan Type, 2026 and 2027";

const description =
  "When the CMS prior authorization rule applies to each type of health plan, what must be ready, and a free readiness checklist in Excel.";

const url = "https://www.nasken.ai/resources/cms-0057-f-deadlines";
const templateHref = "/templates/cms-0057-f-readiness-checklist.xlsx";

// Federal sources checked on December 31, 2026, mass.gov pages on December 25. Recheck them before
// changing any date, and check whether CMS-0062-P has been finalized.
const factSheetHref =
  "https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f";
const ruleHref = "https://www.cms.gov/files/document/cms-0057-f.pdf";
const apiSectionHref =
  "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-C/section-422.121";
const metricsHref =
  "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-C/section-422.122";
const stateRulesHref =
  "https://www.mass.gov/news/governor-healey-announces-final-regs-that-eliminate-prior-authorization-requirements-for-routine-and-essential-health-care";
const stateScopeHref =
  "https://www.mass.gov/event/division-of-insurance-information-sessions-on-211-cmr-52-managed-care-consumer-protections-and-accreditation-of-carriers-06-08-2026";
const drugRuleHref =
  "https://www.federalregister.gov/documents/2026/04/14/2026-07205/medicare-and-medicaid-programs-patient-protection-and-affordable-care-act-interoperability-standards";
const clinicianMeasureHref =
  "https://www.federalregister.gov/documents/2026/11/09/2026-22743/medicare-and-medicaid-programs-cy-2027-payment-policies-under-the-physician-fee-schedule-and-other";
const hospitalMeasureHref =
  "https://www.federalregister.gov/documents/2026/08/04/2026-15833/medicare-program-hospital-inpatient-prospective-payment-systems-for-acute-care-hospitals-ipps-and";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Nasken AI",
    images: [shareImage],
    type: "article",
    publishedTime: "2026-12-25",
  },
};

const dates = [
  ["Medicare Advantage", "January 1, 2026", "January 1, 2027"],
  [
    "Medicaid and CHIP managed care",
    "First rating period starting on or after January 1, 2026",
    "First rating period starting on or after January 1, 2027",
  ],
  [
    "State Medicaid and CHIP fee-for-service programs",
    "January 1, 2026",
    "January 1, 2027, unless CMS grants the state an extension or exemption",
  ],
  [
    "Plans on a federally-facilitated Exchange",
    "First plan year starting on or after January 1, 2026. The decision times don't apply",
    "First plan year starting on or after January 1, 2027",
  ],
  [
    "Massachusetts Health Connector plans, and commercial employer plans",
    "Not covered by this rule",
    "Not covered by this rule",
  ],
];

const apis = [
  {
    title: "Patient Access API.",
    text: "You may already have this one. Add members' prior authorization requests and decisions to it.",
  },
  {
    title: "Provider Access API.",
    text: "In-network providers can ask for data on members they treat, and you answer within one business day. Members can opt out.",
  },
  {
    title: "Payer-to-Payer API.",
    text: "With the member's permission, you request up to five years of data from their previous insurer. You also answer other insurers within one business day.",
  },
  {
    title: "Prior Authorization API.",
    text: "Providers can look up what needs approval and which documents to send, then submit the request. Your answer is an approval with its end date, a denial with a specific reason, or a request for more information.",
  },
];

const checks = [
  {
    title: "Is a person who opted out really left out?",
    text: "Test with made-up members: one who opted out, one with two insurers, and one who has just joined.",
  },
  {
    title: "Is every denial reason specific?",
    text: "Pull a month of denials and look for blank or general reasons. The API will show providers whatever is in that field.",
  },
  {
    title: "Do the decision dates add up?",
    text: "Look for missing dates and for decisions dated before the request. The same fields feed your public metrics.",
  },
  {
    title: "Who fixes it when it breaks?",
    text: "Name an owner for each API, and give providers a way to report a problem.",
  },
];

export default function CmsDeadlinesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guide and free checklist"
        title={
          <>
            <span className="whitespace-nowrap">CMS-0057-F</span> deadlines by plan type
          </>
        }
        description="The federal prior authorization rule has two sets of dates. Decision times and denial reasons have compliance dates in 2026, and the data-sharing APIs in 2027. Your exact date depends on your type of plan."
      />

      <GuideLayout
        path="/resources/cms-0057-f-deadlines"
        card={{
          title: "CMS-0057-F readiness checklist",
          text: "Pick your plan type to see your dates and the items that apply. Excel file, no sign-up.",
          href: templateHref,
          button: "Download the checklist",
          date: "2026-12-25",
          dateLabel: "December 25, 2026",
        }}
      >
        <div className="space-y-4">
          <H2>Your dates</H2>
          <GuideTable
            head={["Type of plan", "Process rules", "APIs"]}
            rows={dates}
          />
          <p>
            <strong className="text-ink">Process rules</strong> are decision times,
            denial reasons and yearly public metrics.{" "}
            <strong className="text-ink">APIs</strong> are the four data connections
            described below. If you run several types of plan, each one follows its own
            row. The dates come from the <TextLink href={ruleHref}>final rule</TextLink>.
          </p>
          <p>
            For Medicaid managed care, look up the rating period in your contract with the
            state. For a plan whose rating period starts on July 1, the compliance date for the
            APIs is July 1, 2027. The rule also leaves it to the state to ask members for permission to
            exchange their data between insurers.
          </p>
        </div>

        <div className="space-y-4">
          <H2>If you only sell Massachusetts plans</H2>
          <p>
            The federal rule covers marketplace plans only on federally-facilitated
            Exchanges. Massachusetts runs its own, the Health Connector, so those plans{" "}
            {"aren't"} covered. Neither are commercial employer plans.
          </p>
          <p>
            The state has its own prior authorization rules, though. Since June 5, 2026,
            the amended 211 CMR 52.00 applies to{" "}
            <TextLink href={stateScopeHref}>
              insured products issued or renewed in Massachusetts
            </TextLink>
            . It <TextLink href={stateRulesHref}>ends prior authorization</TextLink> for some routine and essential care, and requires an answer within 24 hours when a
            delay could seriously affect a {"patient's"} health. Insurers must also post
            their requirements publicly.
          </p>
        </div>

        <div className="space-y-4">
          <H2>What is already in force</H2>
          <ul className={listClass}>
            <li>
              Urgent requests get a decision within 72 hours, and standard requests within 7
              calendar days. This one {"doesn't"} apply to federally-facilitated Exchange plans.
            </li>
            <li>
              Every denial gives a specific reason, however the request was sent.
            </li>
            <li>
              By March 31 each year, you post{" "}
              <TextLink href={metricsHref}>prior authorization metrics</TextLink> on your
              public website. They cover the year before: what needs approval, how many
              requests were approved or denied, and how long decisions took.
            </li>
            <li>
              By the same date, you report to CMS how many members used the Patient Access
              API.
            </li>
          </ul>
          <p>
            The rule leaves out drugs. In April 2026, CMS{" "}
            <TextLink href={drugRuleHref}>proposed</TextLink> similar requirements for them
            (<span className="whitespace-nowrap">CMS-0062-P</span>). In August 2026, it{" "}
            <TextLink href={hospitalMeasureHref}>finalized</TextLink> only the updated technical
            standards from that proposal. Check the{" "}
            <TextLink href="https://www.federalregister.gov/documents/search?conditions%5Bterm%5D=%22CMS-0062%22">
              Federal Register
            </TextLink>{" "}
            for a final rule on drugs.
          </p>
        </div>

        <div className="space-y-4">
          <H2>What the four APIs must do</H2>
          <ul className={listClass}>
            {apis.map((a) => (
              <li key={a.title}>
                <strong className="text-ink">{a.title}</strong> {a.text}
              </li>
            ))}
          </ul>
          <p>
            The Provider Access and Payer-to-Payer APIs also need plain-language
            explanations for members. The details here come from the{" "}
            <TextLink href={apiSectionHref}>Medicare Advantage section</TextLink> of the
            rule and the CMS <TextLink href={factSheetHref}>fact sheet</TextLink>. Other
            plan types have their own sections, so check yours.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Four checks before you go live</H2>
          <p>
            An API can pass a technical test and still send wrong data. These checks are our
            suggestions, not part of the rule.
          </p>
          <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-teal-700">
            {checks.map((c) => (
              <li key={c.title} className="pl-1">
                <strong className="text-ink">{c.title}</strong> {c.text}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <H2>If you are a clinic or hospital</H2>
          <p>
            The rule {"doesn't"} make you use these APIs. Medicare does have a related
            measure, Electronic Prior Authorization, in its Promoting Interoperability
            programs. It is an optional bonus for the 2027 reporting period and required for 2028 onward, both for{" "}
            <TextLink href={clinicianMeasureHref}>clinicians in MIPS</TextLink> and for{" "}
            <TextLink href={hospitalMeasureHref}>hospitals</TextLink>. Older articles say it
            is required for 2027; CMS changed that in its 2026 rules.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Get the checklist</H2>
          <p>
            The checklist is a spreadsheet, free to use and change. Choose your plan type,
            and it shows your dates and which of its 25 items apply. Each item has room for
            an owner, a status and where the evidence is kept.
          </p>
          <DownloadButton href={templateHref} label="Download the checklist" />
          <p>
            Nasken is a Boston firm that builds and tests{" "}
            <TextLink href="/services">healthcare data connections</TextLink>, and reports on
            the quality of the data behind them. A finished checklist {"doesn't"} prove
            compliance.
          </p>
        </div>
      </GuideLayout>

      <CtaBand
        title="Need help getting ready?"
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
