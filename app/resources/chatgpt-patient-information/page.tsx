import { H2, listClass, QuestionLayout, TextLink } from "@/components/guide";
import { articleMetadata } from "@/components/seo";

const path = "/resources/chatgpt-patient-information";

// OpenAI changes this list. Recheck it before editing the plan names below.
const openAiListHref =
  "https://help.openai.com/en/articles/20001069-hipaa-eligible-products-and-functionality";
const cloudHref =
  "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html";
const deidentifyHref =
  "https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html";
const breachHref =
  "https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html";

export const metadata = articleMetadata({
  title: "Can Clinic Staff Use ChatGPT With Patient Information?",
  description:
    "Which ChatGPT accounts can be used with patient information under HIPAA, what staff can do without it, and what to do after a mistake.",
  path,
  date: "2026-12-25",
});

export default function ChatGptPage() {
  return (
    <QuestionLayout
      path={path}
      title="Can clinic staff use ChatGPT with patient information?"
      shortAnswer="Not with a personal account or an ordinary business account. Patient information can go into an AI tool only if the company behind it has signed a business associate agreement with you that covers that exact product."
      cta="Need help setting the rules?"
      related={[
        { href: "/resources/clinic-ai-policy", label: "What a clinic's AI policy should say" },
        {
          href: "/resources/ai-scribe-patient-consent-massachusetts",
          label: "AI scribes and patient agreement",
        },
        { href: "/resources/ai-scribe-note-check", label: "How to check AI scribe notes" },
      ]}
    >
      <div className="space-y-4">
        <H2>Why does the account matter?</H2>
        <p>
          When a company stores or processes patient information for you, HIPAA treats it as
          your business associate, and{" "}
          <TextLink href={cloudHref}>you need a signed agreement with it</TextLink>. This is
          often called a BAA. Without one, staff {"shouldn't"} put patient information into
          the tool, however good it is.
        </p>
      </div>

      <div className="space-y-4">
        <H2>Which ChatGPT accounts can be covered?</H2>
        <p>
          OpenAI keeps <TextLink href={openAiListHref}>a list of products</TextLink> it will
          sign an agreement for. When we checked on December 28, 2026, it included:
        </p>
        <ul className={listClass}>
          <li>ChatGPT for Healthcare</li>
          <li>ChatGPT Enterprise with Regulated Workspace</li>
          <li>ChatGPT for Clinicians</li>
          <li>ChatGPT FedRAMP</li>
          <li>its API for software developers, with certain settings</li>
        </ul>
        <p>
          The Free, Plus, Pro and Business plans were not on the list. The list changes, so
          check it yourself. Being on it {"isn't"} enough either: you still have to sign the
          agreement, and use only the features it covers.
        </p>
      </div>

      <div className="space-y-4">
        <H2>Is it the same for other AI tools?</H2>
        <p>
          Yes. For any tool, ask three things. Have we signed an agreement with this company?
          Does it cover the plan we are on? Does it cover the feature we want to use?
        </p>
      </div>

      <div className="space-y-4">
        <H2>What if staff take out the {"patient's"} name?</H2>
        <p>
          That is usually not enough. Dates, a small town, a phone number, a record number or
          a photo can still point to a person. HIPAA has{" "}
          <TextLink href={deidentifyHref}>two official ways</TextLink> to remove identity from
          health information, and staff {"shouldn't"} have to judge this on their own.
        </p>
      </div>

      <div className="space-y-4">
        <H2>What can staff use it for?</H2>
        <p>With no patient information in it, an AI tool can help with:</p>
        <ul className={listClass}>
          <li>first drafts of general handouts, which a clinician then checks</li>
          <li>job ads, schedules and meeting notes that {"don't"} mention patients</li>
          <li>rewriting a letter template in plainer words</li>
          <li>practice questions for staff training</li>
        </ul>
      </div>

      <div className="space-y-4">
        <H2>What if someone has already pasted in patient information?</H2>
        <p>
          Tell your privacy officer the same day. Write down what was entered, when, and in
          which account, before anyone deletes anything. The clinic then has to work out
          whether it counts as a breach, and HIPAA{" "}
          <TextLink href={breachHref}>sets deadlines</TextLink> for reporting one. Make it
          easy to own up, or you may never hear about it.
        </p>
      </div>

      <div className="space-y-4">
        <H2>What rule can we give staff today?</H2>
        <p className="rounded-xl border border-teal-100 bg-teal-50 px-6 py-5 text-ink">
          “Use only the AI tools on our approved list. Never enter patient information into any
          other tool, even without the name. If it happens, tell the privacy officer the same
          day.”
        </p>
      </div>

      <p>Disclosure: Nasken is a member of the OpenAI Partner Network.</p>
    </QuestionLayout>
  );
}
