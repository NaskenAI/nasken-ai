import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import LegalDocument from "@/components/LegalDocument";
import { company, legalLastUpdated } from "@/components/company";

const description =
  "The terms that apply to your use of nasken.ai, operated by Nasken Inc.";

export const metadata: Metadata = {
  title: "Terms of service — Nasken AI",
  description,
  alternates: {
    canonical: "https://www.nasken.ai/terms",
  },
  openGraph: {
    title: "Terms of service — Nasken AI",
    description,
    url: "https://www.nasken.ai/terms",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

export default function TermsPage() {
  const mail = (
    <a href={`mailto:${company.email}`}>{company.email}</a>
  );

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title={
          <>
            Terms of <span>service</span>
          </>
        }
        description="The rules for using this website. Any work we do for you is covered by a separate written agreement."
      />

      <LegalDocument lastUpdated={legalLastUpdated}>
        <h2 id="about">About these terms</h2>
        <p>
          These terms govern your use of nasken.ai (the &ldquo;website&rdquo;),
          operated by {company.legalName}, {company.incorporation}{" "}
          (&ldquo;Nasken&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using
          the website you agree to them. If you do not agree, please do not use
          the website.
        </p>

        <h2 id="information">Information on the website</h2>
        <p>
          The website gives general information about Nasken and its services.
          It is not professional, legal or medical advice, and it is not an
          offer to provide services. Examples marked &ldquo;illustrative&rdquo;
          do not describe real clients or results.
        </p>
        <p>
          Any engagement with us is governed by a separate written agreement
          signed by both parties. If that agreement conflicts with these
          terms, the agreement applies.
        </p>

        <h2 id="products">Products in development</h2>
        <p>
          The healthcare products described on the website are in
          development. They are not available for clinical use, and nothing on
          the website should be used to make decisions about the care of any
          patient.
        </p>

        <h2 id="contact-form">Using the contact form</h2>
        <p>
          Please send accurate information, and only information you are
          entitled to share. Do not send patient information, other health
          information about an individual, or confidential business
          information through the form. Information sent before a signed
          agreement or non-disclosure agreement is not treated as
          confidential. Our <Link href="/privacy">privacy policy</Link>{" "}
          explains how we handle what you send.
        </p>

        <h2 id="acceptable-use">Acceptable use</h2>
        <p>When using the website, you agree not to:</p>
        <ul>
          <li>break any law or infringe anyone else&rsquo;s rights;</li>
          <li>
            try to gain unauthorised access to the website or the systems
            behind it, or interfere with how it works;
          </li>
          <li>send spam or automated submissions through the contact form;</li>
          <li>copy the website&rsquo;s content in bulk by automated means.</li>
        </ul>

        <h2 id="ip">Intellectual property</h2>
        <p>
          The website and its content, including text, graphics, logos and
          code, belong to {company.legalName} or its licensors. You may view
          and print pages for your own reference. You may not copy, republish
          or use them commercially without our written permission. Other names
          and marks on the website belong to their owners.
        </p>

        <h2 id="links">Links to other websites</h2>
        <p>
          The website may link to websites run by others. We do not control
          them and are not responsible for their content or practices.
        </p>

        <h2 id="disclaimer">Disclaimer</h2>
        <p>
          The website is provided &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo;. To the extent the law allows, we disclaim all
          warranties, express or implied, including warranties of
          merchantability, fitness for a particular purpose and
          non-infringement. We do not promise that the website will be
          uninterrupted, error-free or always up to date.
        </p>

        <h2 id="liability">Limitation of liability</h2>
        <p>
          To the extent the law allows, {company.legalName} is not liable for
          any indirect, incidental, special, consequential or punitive
          damages, or for lost profits, data or business, arising from your
          use of the website. Our total liability for any claim arising from
          the website is limited to US$100. This section does not limit
          liability that cannot be limited by law, and it does not apply to
          services provided under a separate written agreement.
        </p>

        <h2 id="law">Governing law</h2>
        <p>
          These terms are governed by the laws of {company.governingLaw},
          without regard to its conflict-of-law rules. Any dispute arising
          from them will be heard in {company.courts}, and you and we consent
          to the jurisdiction of those courts.
        </p>

        <h2 id="changes">Changes to these terms</h2>
        <p>
          We may update these terms. The new version will be posted on this
          page with a new date at the top, and it applies from that date.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          {company.legalName} &middot; {mail}
        </p>
      </LegalDocument>
    </>
  );
}
