import { H2, listClass, QuestionLayout, TextLink } from "@/components/guide";
import { articleMetadata } from "@/components/seo";

const path = "/resources/choose-healthcare-ai-consultant";

const certificationHref =
  "https://www.hhs.gov/hipaa/for-professionals/faq/2003/are-we-required-to-certify-our-organizations-compliance-with-the-standards/index.html";

export const metadata = articleMetadata({
  title: "How to Choose a Healthcare AI Consultant",
  description:
    "Eight questions to ask before you hire a healthcare AI consultant, the warning signs, and when you don't need one.",
  path,
  date: "2026-12-25",
});

const questions = [
  {
    q: "Who will do the work?",
    a: "Ask for the person's name, and whether any of the work goes to another company.",
  },
  {
    q: "What have you built for healthcare?",
    a: "Ask to see it, or to speak to someone who uses it.",
  },
  {
    q: "Will you sign a business associate agreement?",
    a: "HIPAA requires one if they will handle patient information for you.",
  },
  {
    q: "Where will our data go?",
    a: "Ask which systems and countries, and whether it will be used to train an AI model.",
  },
  {
    q: "How will we know it worked?",
    a: "Agree the measure before work starts, such as minutes saved per claim or errors per 100 notes.",
  },
  {
    q: "What will it cost?",
    a: "Ask for a fixed price for the first step, and what happens if the work takes longer.",
  },
  {
    q: "What do we keep at the end?",
    a: "The code, documents and accounts should be yours, so another company could take over.",
  },
  {
    q: "Do you earn money from products you recommend?",
    a: "It isn't always a problem, but you should know.",
  },
];

export default function ChooseConsultantPage() {
  return (
    <QuestionLayout
      path={path}
      title="How do I choose a healthcare AI consultant?"
      shortAnswer="Pick someone who has worked with health data, tells you who will do the work, and agrees the price and the result before starting. Begin with something small."
      cta="Want to ask us these questions?"
      related={[
        { href: "/boston", label: "Healthcare AI consulting in Boston" },
        { href: "/services", label: "Our services" },
        { href: "/resources/clinic-ai-policy", label: "What a clinic's AI policy should say" },
      ]}
    >
      <div className="space-y-4">
        <H2>What does a healthcare AI consultant do?</H2>
        <p>
          They help you decide where AI is worth using, get your data ready, choose or build
          the tool, and set rules for using it safely. Some only give advice, and some also
          build. Ask which kind you are talking to.
        </p>
      </div>

      <div className="space-y-4">
        <H2>What should I ask before hiring one?</H2>
        <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-teal-700">
          {questions.map((x) => (
            <li key={x.q} className="pl-1">
              <strong className="text-ink">{x.q}</strong> {x.a}
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-4">
        <H2>What are the warning signs?</H2>
        <ul className={listClass}>
          <li>They promise a result before they have seen your data.</li>
          <li>They ask for patient information before a contract is signed.</li>
          <li>They {"can't"} say in plain words what the AI gets wrong.</li>
          <li>They want a long contract before a small first step.</li>
          <li>
            They say a product is “HIPAA certified” as if that settles it. The government{" "}
            <TextLink href={certificationHref}>{"doesn't"} recognize</TextLink> private
            certificates for HIPAA security.
          </li>
        </ul>
      </div>

      <div className="space-y-4">
        <H2>Do I need someone local?</H2>
        <p>
          Not always, because much of this work can be done remotely. Someone local helps if
          you want them on site, or if state rules matter. Massachusetts, for example, has its
          own rules on{" "}
          <TextLink href="/resources/ai-scribe-patient-consent-massachusetts">
            recording conversations
          </TextLink>{" "}
          and on <TextLink href="/resources/ai-inventory-template">{"insurers'"} use of AI</TextLink>.
        </p>
      </div>

      <div className="space-y-4">
        <H2>When {"don't"} I need a consultant?</H2>
        <p>
          If a product you already pay for does the job, ask that vendor to set it up first.
          You may also not need one if the task is small and carries little risk, such as
          drafting general letters with no patient information.
        </p>
      </div>

      <div className="space-y-4">
        <H2>How does Nasken answer these questions?</H2>
        <p>
          Our founder is your main contact. Everyone who will work on your project is named in
          the statement of work. We usually start with{" "}
          <TextLink href="/assessment">a two-week assessment</TextLink>, at a fixed price
          agreed before we begin. We work inside your own cloud account, so your code and data
          stay with you, and we sign a business associate agreement when the work needs
          patient information (see <TextLink href="/security">how we handle data</TextLink>).{" "}
          {"We're"} members of the AWS, Microsoft and OpenAI partner
          programs. If we would earn anything from a product we recommend, we tell you before
          you decide. Ask us the rest on a call.
        </p>
      </div>
    </QuestionLayout>
  );
}
