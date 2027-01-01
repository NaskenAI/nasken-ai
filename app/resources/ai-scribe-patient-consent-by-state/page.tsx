import { GuideTable, H2, listClass, QuestionLayout, TextLink } from "@/components/guide";
import {
  everyoneStates,
  mixedStates,
  onePersonStates,
  type RecordingLaw,
} from "@/components/recordingLawsData";
import { articleMetadata } from "@/components/seo";

const path = "/resources/ai-scribe-patient-consent-by-state";

const federalHref = "https://www.law.cornell.edu/uscode/text/18/2511";
const louisianaHref = "https://www.legis.la.gov/Legis/ViewDocument.aspx?d=1480567";
const rhodeIslandHref =
  "http://webserver.rilegislature.gov/Statutes/TITLE23/23-108/23-108-3.htm";
const rhodeIslandTherapyHref =
  "http://webserver.rilegislature.gov/Statutes/TITLE40.1/40.1-5.5/40.1-5.5-3.htm";
const coloradoTherapyHref =
  "https://www.leg.colorado.gov/laws/session-laws/HB26-1195/358/download";
const coloradoNoticeHref =
  "https://www.leg.colorado.gov/laws/session-laws/SB26-189/131/download";
const illinoisTherapyHref =
  "https://www.ilga.gov/documents/legislation/publicacts/104/104-0054.htm";
const maineTherapyHref = "https://legislature.maine.gov/statutes/32/title32sec13870.html";
const arizonaTherapyHref = "https://s3.amazonaws.com/govhawk-registers/AZ_20250926.pdf";
const texasHref = "https://tcss.legis.texas.gov/resources/BC/htm/BC.552.htm";
const cloudHref =
  "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html";

export const metadata = articleMetadata({
  title: "Do Patients Have to Agree to an AI Scribe? Rules by State",
  description:
    "What each state's recording law says about AI scribes, in person and by phone or video, plus the new state laws on AI note-taking.",
  path,
  date: "2027-01-01",
});

const lawLink = (r: RecordingLaw) => <TextLink href={r.href}>{r.law}</TextLink>;

const byVisitRows = (laws: RecordingLaw[]) =>
  laws.map((r) => [
    r.state,
    r.inPerson,
    r.remote,
    <div key={r.state} className="space-y-1">
      {r.note && <p>{r.note}</p>}
      <p>{lawLink(r)}</p>
    </div>,
  ]);

export default function ScribeConsentByStatePage() {
  return (
    <QuestionLayout
      path={path}
      title="Do patients have to agree to an AI scribe? Rules for every state"
      shortAnswer="It depends on the state. In some, everyone must agree or know. In most, one person in the conversation is enough, and that can be the clinician. Asking everyone first is the safest approach in all of them."
      cta="Setting up an AI scribe?"
      related={[
        {
          href: "/resources/ai-scribe-patient-consent-massachusetts",
          label: "The Massachusetts rule in detail",
        },
        { href: "/resources/ai-scribe-note-check", label: "How to check AI scribe notes" },
        { href: "/resources/clinic-ai-policy", label: "What a clinic's AI policy should say" },
      ]}
    >
      <div className="space-y-4">
        <H2>What should we do?</H2>
        <p>
          Tell everyone in the conversation and ask for a clear yes, in every state. That one
          habit fits the strictest recording laws, and it covers video visits where the patient
          is in another state. Therapy sessions may need written consent, as explained below.
        </p>
        <p className="rounded-xl border border-teal-100 bg-teal-50 px-6 py-5 text-ink">
          “I use an AI tool that records our visit and drafts my notes. I check the notes before
          they go in your record. Is that all right with everyone here? You can say no, or ask
          me to stop at any time.”
        </p>
        <p>Then write in the record that you asked, and what they said.</p>
      </div>

      <div className="space-y-4">
        <H2>Which states have laws about AI note-taking?</H2>
        <p>These apply on top of the recording laws in the tables below.</p>
        <ul className={listClass}>
          <li>
            <strong className="text-ink">Louisiana.</strong> Since August 1, 2026, licensed health
            professionals must <TextLink href={louisianaHref}>tell the patient out loud</TextLink>{" "}
            before recording any part of a visit that AI will transcribe.
          </li>
          <li>
            <strong className="text-ink">Rhode Island.</strong> Since June 22, 2026, providers that
            use AI to document visits must{" "}
            <TextLink href={rhodeIslandHref}>notify patients and check the notes</TextLink> for
            accuracy afterward.
          </li>
          <li>
            <strong className="text-ink">Texas.</strong> Since January 1, 2026, a{" "}
            <TextLink href={texasHref}>state AI law</TextLink> has called for telling patients when
            AI is used in their care. It {"isn't"} clear whether that reaches private clinics or AI
            scribes, so telling them is the safe choice.
          </li>
          <li>
            <strong className="text-ink">Colorado.</strong> From January 1, 2027, providers covered
            by HIPAA must give patients a{" "}
            <TextLink href={coloradoNoticeHref}>general notice about advanced technologies</TextLink>.
            The law {"doesn't"} mention scribes.
          </li>
        </ul>
      </div>

      <div className="space-y-4">
        <H2>What about therapy sessions?</H2>
        <p>Some states have stricter rules when AI records or transcribes therapy.</p>
        <ul className={listClass}>
          <li>
            <TextLink href={coloradoTherapyHref}>Colorado</TextLink>,{" "}
            <TextLink href={illinoisTherapyHref}>Illinois</TextLink> and{" "}
            <TextLink href={maineTherapyHref}>Maine</TextLink> require written notice and written
            consent. Each law lists the professionals it covers.
          </li>
          <li>
            <TextLink href={rhodeIslandTherapyHref}>Rhode Island</TextLink> has a similar law. Its
            wording is unclear for ordinary scribes, so get written consent.
          </li>
          <li>
            <TextLink href={arizonaTherapyHref}>Arizona</TextLink> requires people licensed by its
            behavioral health board to get written consent before taping a client. For telehealth,
            the client can agree out loud if {"it's"} documented. From January 1, 2027, the consent
            must also cover AI.
          </li>
        </ul>
      </div>

      <div className="space-y-4">
        <H2>Where must everyone agree or know?</H2>
        <GuideTable
          label="States where everyone must agree or know"
          head={["State", "In person", "Phone and video", "Details and law"]}
          rows={byVisitRows(everyoneStates)}
        />
      </div>

      <div className="space-y-4">
        <H2>Where does it depend, or stay unclear?</H2>
        <p>In these states, treat everyone’s agreement as required.</p>
        <GuideTable
          label="States where the rule depends on the visit or is unclear"
          head={["State", "In person", "Phone and video", "Details and law"]}
          rows={byVisitRows(mixedStates)}
        />
      </div>

      <div className="space-y-4">
        <H2>{"Where is one person's agreement enough?"}</H2>
        <p>
          In these places, the recording law is met if one person in the conversation agrees, and
          the clinician counts. <TextLink href={federalHref}>Federal law</TextLink> works the same
          way. Many of these laws {"don't"} protect a recording made to commit a crime or cause harm.
        </p>
        <GuideTable
          label="States where one person's agreement is enough"
          head={["State", "Good to know", "Law"]}
          rows={onePersonStates.map((r) => [r.state, r.note ?? "", lawLink(r)])}
        />
      </div>

      <div className="space-y-4">
        <H2>Does HIPAA cover this?</H2>
        <p>
          HIPAA is separate. If the scribe company handles patient information for you,{" "}
          <TextLink href={cloudHref}>HIPAA requires a signed agreement</TextLink> with it. That{" "}
          {"doesn't"} replace telling the patient.
        </p>
      </div>

      <div className="space-y-4">
        <H2>How we checked this</H2>
        <p>
          We read the law linked in each row on January 1, 2027. For Alabama, Arkansas, California,
          Georgia, New Mexico and Tennessee we read republished copies, because the official pages
          {" "}{"wouldn't"} open. We found the AI laws by searching, so there may be others. Court
          decisions can change how a law applies, and states are passing new AI laws quickly, so
          ask your lawyer to confirm the rule where you work.
        </p>
      </div>
    </QuestionLayout>
  );
}
