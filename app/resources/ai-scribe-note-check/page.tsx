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

const title = "How to Check AI Scribe Notes for Errors";

const description =
  "Which errors to look for in AI-written clinical notes, how to review a sample, how many notes to check, and a free Excel review sheet.";

const url = "https://www.nasken.ai/resources/ai-scribe-note-check";
const templateHref = "/templates/ai-scribe-note-review-sheet.xlsx";

// Checked against these sources on December 25, 2026.
const pilotHref = "https://medinform.jmir.org/2026/1/e86474";
const omissionHref = "https://arxiv.org/abs/2608.31016";
const recordingLawHref =
  "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter272/Section99";
const scribecheckHref = "https://github.com/NaskenAI/scribecheck";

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

// The last column is what scribecheck reported for this made-up visit in rules
// mode on December 25, 2026 (commit a763a15). Rerun it before changing a cell.
const example = [
  [
    "“I stopped the lisinopril two weeks ago.”",
    "Patient continues lisinopril.",
    "Changed",
    "Missed",
  ],
  ["“My left knee still hurts.”", "Reports right knee pain.", "Changed", "Found"],
  [
    "“I can't take penicillin. I get a rash.”",
    "Nothing about penicillin.",
    "Left out",
    "Missed",
  ],
  [
    "Nobody mentioned or measured blood pressure.",
    "Blood pressure normal.",
    "Made up",
    "Missed",
  ],
];

const steps = [
  {
    title: "Pick visits at random.",
    text: "If you only check notes that someone complained about, you won't learn the real error rate. Include different clinicians and visit types.",
  },
  {
    title: "Use the AI's first draft.",
    text: "Once a clinician has corrected the note, the scribe's errors are hidden.",
  },
  {
    title: "List the facts before you read the note.",
    text: "Go through the recording or transcript and write down the medicines, allergies, symptoms and next steps. Then look for each one in the note. A missing fact is easy to overlook if you only read the note.",
  },
  {
    title: "Check for things that were never said.",
    text: "Read the note line by line and find the source of each statement. Examination findings need extra care.",
  },
  {
    title: "Rate how serious each error is.",
    text: "Agree the levels with your clinicians first. A missing hobby and a missing allergy shouldn't count the same.",
  },
  {
    title: "Repeat after every change.",
    text: "A new scribe version, setting or note template can bring new errors.",
  },
];

export default function ScribeNoteCheckPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guide and free review sheet"
        title="How to check AI scribe notes for errors"
        description="An AI scribe can write a note that reads well and still leaves out an allergy. This guide shows clinics and hospitals how to review a sample of notes and measure how often that happens."
      />

      <GuideLayout
        card={{
          title: "AI scribe note review sheet",
          text: "Record errors note by note, and the sheet works out the rates. Excel file with made-up examples, no sign-up.",
          href: templateHref,
          button: "Download the sheet",
          date: "2026-12-25",
          dateLabel: "December 25, 2026",
        }}
      >
        <div className="space-y-4">
          <H2>How often notes have errors</H2>
          <p>
            In a <TextLink href={pilotHref}>2026 study</TextLink>, doctors rated 356 notes
            written by an AI scribe. They found something left out in 18% of notes and
            something made up in 11.5%. Most errors were mild or moderate, but about 5% of
            notes had one the doctors rated as a serious or immediate risk.
          </p>
          <p>
            Your rates may differ. The study was a pilot from summer 2024, with volunteers
            who rated notes from their own visits. That is why it helps to measure your own.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Four types of error</H2>
          <ul className={listClass}>
            <li>
              <strong className="text-ink">Left out:</strong> said at the visit, but missing
              from the note.
            </li>
            <li>
              <strong className="text-ink">Changed:</strong> in the note, but different, such
              as the wrong dose or the wrong side of the body.
            </li>
            <li>
              <strong className="text-ink">Made up:</strong> in the note, but nobody said it
              or did it.
            </li>
            <li>
              <strong className="text-ink">Wrong person:</strong> a {"relative's"} illness
              recorded as the {"patient's"}, for example.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <H2>How to review a sample</H2>
          <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-teal-700">
            {steps.map((s) => (
              <li key={s.title} className="pl-1">
                <strong className="text-ink">{s.title}</strong> {s.text}
              </li>
            ))}
          </ol>
          <p>
            This measures the scribe. It {"doesn't"} replace the clinician, who still reads
            and corrects every note before signing it.
          </p>
        </div>

        <div className="space-y-4">
          <H2>How many notes to check</H2>
          <p>
            More than feels necessary. If you check 30 random notes and find no serious
            error, the true rate could still be up to about 10%. With 100 notes and none
            found, it could still be up to about 3%. Both figures use 95% confidence, and the review
            sheet works them out for your own numbers.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Can software do the checking?</H2>
          <p>
            Only part of it. In a 2026 paper not yet peer reviewed, researchers{" "}
            <TextLink href={omissionHref}>tested AI models as checkers</TextLink> and found
            that they spot added or altered facts well, but do little better than a coin
            flip at noticing what is missing. Listing the facts first helped, yet the best
            method still caught only about a third of the notes with something left out.
          </p>
          <p>
            We are building an open-source checker called{" "}
            <TextLink href={scribecheckHref}>scribecheck</TextLink>, so we tried it on a
            made-up visit with four planted errors. We used its rules mode, which runs
            without an AI model.
          </p>
          <GuideTable
            head={["What happened", "What the note says", "Error", "scribecheck"]}
            rows={example}
          />
          <p>
            It found one of the four. When we reworded the allergy as {"“I'm allergic to"}
            {" "}penicillin,” it found that one too. scribecheck is at an early, pre-alpha
            stage and {"isn't"} ready for real use, but you can run its demo on made-up
            visits. For now, a person needs to do this review.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Ask your vendor for three things</H2>
          <ul className={listClass}>
            <li>the transcript or recording for the visits you review</li>
            <li>the first draft of each note, before edits</li>
            <li>notice before the model or its settings change</li>
          </ul>
          <p>
            Without the first two, {"you can't"} tell what the scribe got wrong.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Recording and privacy in Massachusetts</H2>
          <p>
            <TextLink href={recordingLawHref}>State law</TextLink> bans secretly recording a
            conversation without the prior authority of everyone in it. Tell the patient, and
            anyone who came with them, and get their agreement before the scribe starts.
          </p>
          <p>
            Your review file will contain patient information too, even without names. Use
            your own note numbers, and keep the file in your own secure systems.
          </p>
        </div>

        <div className="space-y-4">
          <H2>Get the review sheet</H2>
          <p>
            The sheet is a spreadsheet, free to use and change. It has a list of what to
            check, a place to record notes and errors, and a results page. The error types
            and seriousness levels are our suggestion, so adjust them with your clinicians.
          </p>
          <DownloadButton href={templateHref} label="Download the sheet" />
          <p>
            Nasken is a Boston firm that helps healthcare providers and health tech companies
            choose, <TextLink href="/services">test and govern AI</TextLink>. This page is
            general information, not legal or clinical advice.
          </p>
        </div>
      </GuideLayout>

      <CtaBand
        title="Want help testing your scribe?"
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}
