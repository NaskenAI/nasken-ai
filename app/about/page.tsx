import type { Metadata } from "next";
import { UserRound } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { company, external } from "@/components/company";

const description =
  "Nasken is an AI, software engineering and cloud consulting company based in Boston, founded by Sandesh GV in 2025.";

export const metadata: Metadata = {
  title: "About | Nasken",
  description,
  alternates: { canonical: "https://www.nasken.ai/about" },
  openGraph: {
    title: "About | Nasken",
    description,
    url: "https://www.nasken.ai/about",
    siteName: "Nasken",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "About | Nasken", description },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Nasken" />

      <section className="container-content py-10 sm:py-12">
        <div className="max-w-prose space-y-5 text-ink-muted">
          <p>
            Nasken is an AI, software engineering and cloud consulting company based in Boston,
            working with clients worldwide. We help companies design, build and review AI and
            cloud systems that hold up in daily use, inside their own cloud accounts.
          </p>
          <p>Nasken is an NVIDIA Inception member.</p>
          <p>
            We work with startups, scale-ups and established companies. Healthcare work,
            including EHR integration, FHIR engineering and clinical AI evaluation, is handled
            by our healthcare practice,{" "}
            <a href={company.healthSite} {...external} className="link">
              Nasken Health
            </a>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="founder-heading" className="border-t border-line">
        <div className="container-content py-10 sm:py-12">
          <h2 id="founder-heading">Founder</h2>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:gap-10">
            {/* Headshot placeholder. Replace with:
                <img src="/sandesh-gv.jpg" alt="Sandesh GV" width={144} height={144} className="h-36 w-36 rounded-full object-cover" /> */}
            <div
              role="img"
              aria-label="Photo of Sandesh GV to be added"
              className="flex h-36 w-36 shrink-0 items-center justify-center rounded-full border border-line bg-white"
            >
              <UserRound size={56} className="text-ink-muted/60" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="max-w-prose">
              <h3>Sandesh GV</h3>
              <p className="mt-3 text-ink-muted">
                Sandesh GV founded Nasken in 2025. He has worked as a software engineer for more
                than 13 years, at Bosch, Oracle and Meta. He holds an MS in Engineering from the
                University of Massachusetts Amherst and is an IEEE Senior Member.
              </p>
              <p className="mt-4">
                <a href={company.founderLinkedin} {...external} className="link">
                  Sandesh GV on LinkedIn
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
