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
import { articleMetadata } from "@/components/seo";
import { CtaBand } from "@/components/ui";

const path = "/resources/ai-pilot-plan";
const templateHref = "/templates/ai-pilot-planner.xlsx";

export const metadata = articleMetadata({
  title: "How to Plan an AI Pilot in Healthcare",
  description:
    "How to choose a small AI pilot, set goals, work out honest savings, and decide whether to expand or stop. With a free Excel planner.",
  path,
  date: "2026-12-25",
});

// Made-up numbers, the same as the example in the planner. If you change one,
// change both.
const savings = [
  ["Minutes saved", "3", "5", "6"],
  ["Usable share", "40%", "60%", "80%"],
  ["Left each month", "$380", "$2,300", "$4,220"],
  ["Months to pay back", "39.5", "6.5", "3.6"],
];

export default function PilotPlanPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guide and free planner"
        title="How to plan an AI pilot in healthcare"
        description="A pilot should end with a clear yes or no. That only happens if you decide what success looks like before you start."
      />

      <GuideLayout
        path={path}
        card={{
          title: "AI pilot planner",
          text: "Goals, savings, a weekly log and a go or stop suggestion. Excel file with a made-up example, no sign-up.",
          href: templateHref,
          button: "Download the planner",
          date: "2026-12-25",
          dateLabel: "December 25, 2026",
        }}
      >
        <div className="space-y-4">
          <H2>1. Pick one small job</H2>
          <p>
            Choose something staff do often, that takes real time, and where a mistake can be
            caught before it does harm. Good first pilots include filling in details from a
            form, sorting requests, or drafting a routine letter.
          </p>
          <p>
            Leave out anything urgent, and anything where the AI would decide about a{" "}
            {"person's"} care or coverage by itself.
          </p>
        </div>

        <div className="space-y-4">
          <H2>2. Measure how it works today</H2>
          <p>
            Time real cases and count real errors before the AI starts. Without this, nobody can
            say whether it helped.
          </p>
        </div>

        <div className="space-y-4">
          <H2>3. Set the goals before you start</H2>
          <ul className={listClass}>
            <li>
              <strong className="text-ink">Time:</strong> minutes per task, including the time a
              person spends checking.
            </li>
            <li>
              <strong className="text-ink">Quality:</strong> errors per 100, compared with today.
            </li>
            <li>
              <strong className="text-ink">People:</strong> whether the staff who use it want to
              keep it.
            </li>
          </ul>
          <p>Mark which goals it must meet. If it misses one of those, it {"isn't"} ready.</p>
        </div>

        <div className="space-y-4">
          <H2>4. Be honest about savings</H2>
          <p>
            Saving five minutes a task {"doesn't"} mean you can use all five. Work out a
            cautious, an expected and a best version. This made-up example has 2,000 tasks a
            month, staff time at $32 an hour, a running cost of $900 a month and a one-time cost
            of $15,000:
          </p>
          <GuideTable
            compact
            head={["Example", "Cautious", "Expected", "Best"]}
            rows={savings}
          />
          <p>
            “Left each month” is what remains after the running cost. The same tool pays for itself in under four months or takes more than three years.
            If only the best version works, think again.
          </p>
        </div>

        <div className="space-y-4">
          <H2>5. Write down errors every week</H2>
          <p>
            Record what went wrong and what you changed, even for small errors. If an error could
            have harmed someone or broken a rule, stop and look into it before you go on.
          </p>
        </div>

        <div className="space-y-4">
          <H2>6. Decide: expand, fix or stop</H2>
          <ul className={listClass}>
            <li>
              <strong className="text-ink">Expand</strong> if it met every must-have goal, had no
              serious errors, and is worth the cost. Do it one step at a time.
            </li>
            <li>
              <strong className="text-ink">Fix and test again</strong> if it missed a goal and
              you know why.
            </li>
            <li>
              <strong className="text-ink">Stop</strong> if it missed and nobody knows why. A
              cheap no is a good result.
            </li>
          </ul>
          <p>
            Before you expand, name an owner, and make sure your privacy, legal and security
            teams agree.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Get the planner</H2>
          <p>
            It is a spreadsheet, free to use and change. It has a plan, a savings calculator, a
            weekly log and a decision page that suggests what to do next. If you are still
            choosing a tool, start with{" "}
            <TextLink href="/resources/ai-vendor-questions">our questions for vendors</TextLink>.
          </p>
          <DownloadButton href={templateHref} label="Download the planner" />
          <p>
            Nasken runs four to six week pilots on your own data, with the goal agreed first. See{" "}
            <TextLink href="/services#engagement">ways to work with us</TextLink>.
          </p>
        </div>
      </GuideLayout>

      <CtaBand
        title="Have a pilot in mind?"
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
