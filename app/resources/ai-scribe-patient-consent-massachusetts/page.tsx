import { H2, listClass, QuestionLayout, TextLink } from "@/components/guide";
import { articleMetadata } from "@/components/seo";

const path = "/resources/ai-scribe-patient-consent-massachusetts";

const lawHref =
  "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter272/Section99";
const instructionHref = "https://www.mass.gov/doc/7560-wiretapping/download";
const cloudHref =
  "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html";

export const metadata = articleMetadata({
  title: "Do Patients Have to Agree to an AI Scribe in Massachusetts?",
  description:
    "What the Massachusetts recording law means for AI scribes, who has to know, and words staff can use to ask patients.",
  path,
  date: "2026-12-25",
});

export default function ScribeConsentPage() {
  return (
    <QuestionLayout
      path={path}
      title="Do patients have to agree to an AI scribe in Massachusetts?"
      shortAnswer="You can't record them in secret. Tell everyone in the conversation, and ask for a clear yes before the scribe starts."
      cta="Setting up an AI scribe?"
      related={[
        { href: "/resources/ai-scribe-note-check", label: "How to check AI scribe notes" },
        {
          href: "/resources/chatgpt-patient-information",
          label: "ChatGPT and patient information",
        },
        { href: "/resources/clinic-ai-policy", label: "What a clinic's AI policy should say" },
      ]}
    >
      <div className="space-y-4">
        <H2>What does the law say?</H2>
        <p>
          In Massachusetts, <TextLink href={lawHref}>chapter 272, section 99</TextLink> makes it a crime to
          secretly record a conversation unless everyone in it has given permission first. The
          penalty can be a fine of up to $10,000, up to five years in state prison, or both. An
          AI scribe listens through a device, so treat it like any other recording.
        </p>
      </div>

      <div className="space-y-4">
        <H2>Is telling them enough, or do they have to say yes?</H2>
        <p>
          The {"state's"}{" "}
          <TextLink href={instructionHref}>standard instruction to juries</TextLink> says a
          recording {"isn't"} secret if everyone actually knows about it, even if nobody said
          “I agree”. So in Massachusetts, the question is whether they knew.
        </p>
        <p>
          We still suggest asking for a clear yes. It removes doubt about who knew, and
          patients should be able to refuse. The instruction was written for criminal trials,
          not clinics, so ask your lawyer to approve your process.
        </p>
      </div>

      <div className="space-y-4">
        <H2>Who counts as “everyone”?</H2>
        <ul className={listClass}>
          <li>the patient</li>
          <li>family members, caregivers and interpreters</li>
          <li>other staff in the room</li>
          <li>anyone on the phone or video call</li>
          <li>anyone who joins partway through, so tell them too</li>
        </ul>
      </div>

      <div className="space-y-4">
        <H2>What can staff say?</H2>
        <p className="rounded-xl border border-teal-100 bg-teal-50 px-6 py-5 text-ink">
          “I use a tool that listens to our visit and drafts my notes. I check the notes before
          they go in your record. Is that all right with everyone here? You can say no, or ask
          me to stop at any time.”
        </p>
        <p>
          Then write in the record that you asked, and what they said. A sign in the waiting
          room helps, but it {"doesn't"} show that this patient knew.
        </p>
      </div>

      <div className="space-y-4">
        <H2>What if the patient says no?</H2>
        <p>
          Turn it off and take notes the usual way. Saying no {"shouldn't"} change their care.
        </p>
      </div>

      <div className="space-y-4">
        <H2>{"Doesn't"} HIPAA cover this?</H2>
        <p>
          HIPAA is a separate rule. If the scribe company handles patient information for you,{" "}
          <TextLink href={cloudHref}>HIPAA requires a signed agreement</TextLink> with it. That
          agreement is between you and the company. It {"doesn't"} replace telling the patient.
        </p>
      </div>

      <div className="space-y-4">
        <H2>What about video visits with patients in other states?</H2>
        <p>
          Another {"state's"} recording law may apply as well. See{" "}
          <TextLink href="/resources/ai-scribe-patient-consent-by-state">
            the rules for every state
          </TextLink>
          . The simplest approach is to ask
          every patient, wherever they are.
        </p>
      </div>
    </QuestionLayout>
  );
}
