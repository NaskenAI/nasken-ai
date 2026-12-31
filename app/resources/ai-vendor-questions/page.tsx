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

const path = "/resources/ai-vendor-questions";
const templateHref = "/templates/ai-vendor-scorecard.xlsx";

const cloudHref =
  "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html";
const certificationHref =
  "https://www.hhs.gov/hipaa/for-professionals/faq/2003/are-we-required-to-certify-our-organizations-compliance-with-the-standards/index.html";
const fairnessHref =
  "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-92/subpart-C/section-92.210";

export const metadata = articleMetadata({
  title: "21 Questions to Ask a Healthcare AI Vendor",
  description:
    "What to ask before you buy an AI tool for a clinic, hospital or health plan, which answers to be careful of, and a free Excel scorecard.",
  path,
  date: "2026-12-25",
});

// The same questions, in the same order, as the scorecard. If you change one,
// change both.
const areas = [
  {
    area: "What it does",
    questions: [
      [
        "What exactly does the tool do, and what should it not be used for?",
        "A plain answer, including limits. Be careful if it \"does everything\".",
      ],
      [
        "Who already uses it for the same job as ours, and can we talk to them?",
        "A named customer like you who will take a call.",
      ],
      [
        "Is it regulated as a medical device? If so, can we see the paperwork?",
        "A clear yes with the FDA record, or a clear no with the reason.",
      ],
    ],
  },
  {
    area: "How well it works",
    questions: [
      [
        "How often is it wrong, and how was that measured?",
        "Error rates, how many cases, and whose data. Not only \"98% accurate\".",
      ],
      [
        "Was it tested on people and settings like ours?",
        "Results by age, sex, race, language and type of clinic or plan.",
      ],
      [
        "Can we test it on our own cases before we commit?",
        "A trial with your own cases, with the pass mark agreed first.",
      ],
      [
        "What happens when it is not sure?",
        "It says so, and sends the case to a person.",
      ],
    ],
  },
  {
    area: "Patient information",
    questions: [
      [
        "Will you sign a business associate agreement that covers this exact product and plan?",
        "Yes, and they send it before you share anything.",
      ],
      [
        "Where is our data stored, who can see it, and from which countries?",
        "Named locations and roles, in writing.",
      ],
      [
        "Do you use our data to train AI, yours or anyone else's?",
        "No, or only if you agree in writing.",
      ],
      [
        "How long do you keep our data, and how do you delete it when we leave?",
        "A set time, and written proof of deletion.",
      ],
      [
        "Have you had a security breach in the last three years, and what changed?",
        "A straight answer. Ask for their latest outside security review too.",
      ],
    ],
  },
  {
    area: "Fit with our work",
    questions: [
      [
        "Does it connect to the systems we already use, and who does that work?",
        "A working connection, shown live, and who pays for it.",
      ],
      [
        "What will staff do differently, and how long does training take?",
        "A day-in-the-life example for each role.",
      ],
      [
        "How do staff correct a mistake and report a problem?",
        "Easy to correct, and reports go to a real person.",
      ],
    ],
  },
  {
    area: "Control and safety",
    questions: [
      [
        "How do we see what the AI did in each case, and who approved it?",
        "A record for each case that you can export.",
      ],
      [
        "Will you tell us before the AI model or its settings change?",
        "Yes, in the contract, with time to retest.",
      ],
      [
        "What do we do if it stops working for a day?",
        "A simple backup plan.",
      ],
    ],
  },
  {
    area: "Price and contract",
    questions: [
      [
        "What is the full cost for the first year, including setup, training and connections?",
        "One number in writing, with what could make it go up.",
      ],
      [
        "Can we stop after a short trial, and get our data back?",
        "A trial or an early exit, and data in a usable format.",
      ],
      [
        "Who is responsible if the tool causes harm or leaks data?",
        "Terms your lawyer has read and accepts.",
      ],
    ],
  },
];

const careful = [
  [
    "“It is 98% accurate.”",
    "On how many cases, and whose? What does it get wrong, and how bad are those errors?",
  ],
  [
    "“We are HIPAA certified.”",
    "Will you sign a business associate agreement for this exact product and plan?",
  ],
  ["“It is FDA cleared.”", "What is the FDA number, and does it cover the way we would use it?"],
  ["“It learns as you use it.”", "What changes, who tests it again, and how will we be told?"],
  ["“Your data is safe with us.”", "Where is it kept, who can see it, and do you train AI on it?"],
];

export default function VendorQuestionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guide and free scorecard"
        title="21 questions to ask a healthcare AI vendor"
        description="A demo shows a tool on a good day. These questions show how it behaves on a bad one, what happens to your data, and what it will really cost."
      />

      <GuideLayout
        path={path}
        card={{
          title: "AI vendor scorecard",
          text: "All 21 questions, with a side-by-side comparison of up to three tools. Excel file, no sign-up.",
          href: templateHref,
          button: "Download the scorecard",
          date: "2026-12-25",
          dateLabel: "December 25, 2026",
        }}
      >
        <div className="space-y-4">
          <H2>Start with these six</H2>
          <p>If a vendor {"can't"} answer these, you can stop there.</p>
          <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-teal-700">
            <li className="pl-1">
              <strong className="text-ink">How often is it wrong, and how was that measured?</strong>{" "}
              Ask for error rates, the number of cases and whose data it was.
            </li>
            <li className="pl-1">
              <strong className="text-ink">Can we test it on our own cases first?</strong> Agree
              what counts as a pass before the test.
            </li>
            <li className="pl-1">
              <strong className="text-ink">Will you sign a business associate agreement?</strong>{" "}
              HIPAA <TextLink href={cloudHref}>requires one</TextLink> if they handle patient
              information for you.
            </li>
            <li className="pl-1">
              <strong className="text-ink">Do you use our data to train AI?</strong> Get the
              answer in the contract.
            </li>
            <li className="pl-1">
              <strong className="text-ink">
                Can we see what the AI did in each case, and who approved it?
              </strong>{" "}
              You will need this if something goes wrong.
            </li>
            <li className="pl-1">
              <strong className="text-ink">What is the full cost for the first year?</strong>{" "}
              Include setup, training and connecting it to your systems.
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <H2>All 21 questions</H2>
          <p>These are the questions in the scorecard, with what a good answer looks like.</p>
          {areas.map((a) => (
            <div key={a.area} className="space-y-3 pt-2">
              <h3 className="text-xl font-bold text-ink">{a.area}</h3>
              <GuideTable head={["Question", "A good answer"]} rows={a.questions} />
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <H2>Answers to be careful of</H2>
          <GuideTable head={["If they say", "Ask next"]} rows={careful} />
          <p>
            On the second one, the government{" "}
            <TextLink href={certificationHref}>{"doesn't"} recognize</TextLink> private
            certificates for HIPAA security. A certificate can still be useful, but it{" "}
            {"doesn't"} replace the agreement.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Ask who it was tested on</H2>
          <p>
            A tool can work well on average and badly for some patients. Ask for results by
            age, sex, race, language and disability, and by type of clinic. If you receive
            federal funding, you also have{" "}
            <TextLink href={fairnessHref}>a duty to look for and reduce</TextLink> the risk of
            discrimination from tools that support care decisions.
          </p>
        </div>

        <div className="space-y-4">
          <H2>How to compare the answers</H2>
          <ul className={listClass}>
            <li>Send every vendor the same questions, and ask for answers in writing.</li>
            <li>Score the proof, not the promise. “Yes” with nothing to show scores low.</li>
            <li>Ask two people to score separately, then talk about where they differ.</li>
            <li>
              {"Don't"} let a high total hide a failed must-have, such as no agreement on patient
              information.
            </li>
          </ul>
          <p>
            Then try the best one on a small job. Our guide to{" "}
            <TextLink href="/resources/ai-pilot-plan">planning an AI pilot</TextLink> shows how.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Get the scorecard</H2>
          <p>
            It is a spreadsheet, free to use and change. Type in up to three tools, score each
            answer from 0 to 3, and it shows totals and any must-haves without proof. The
            example scores are made up, and the weights are our suggestion.
          </p>
          <DownloadButton href={templateHref} label="Download the scorecard" />
          <p>
            Nasken helps clinics, hospitals and health plans choose and test AI tools. See{" "}
            <TextLink href="/assessment">how our two-week assessment works</TextLink>.
          </p>
        </div>
      </GuideLayout>

      <CtaBand
        title="Choosing an AI tool?"
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
