import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import LegalDocument from "@/components/LegalDocument";
import { company, privacyLastUpdated } from "@/components/company";

const description =
  "How Nasken Inc. collects, uses and shares information through nasken.ai, including the contact form.";

export const metadata: Metadata = {
  title: "Privacy policy — Nasken AI",
  description,
  alternates: {
    canonical: "https://www.nasken.ai/privacy",
  },
  openGraph: {
    title: "Privacy policy — Nasken AI",
    description,
    url: "https://www.nasken.ai/privacy",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

export default function PrivacyPage() {
  const mail = (
    <a href={`mailto:${company.email}`}>{company.email}</a>
  );

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title={
          <>
            Privacy <span>policy</span>
          </>
        }
        description="What we collect through this website, why, and what you can ask us to do with it."
      />

      <LegalDocument lastUpdated={privacyLastUpdated}>
        <h2 id="who-we-are">Who we are</h2>
        <p>
          This website, nasken.ai, is operated by {company.legalName},{" "}
          {company.incorporation} (&ldquo;Nasken&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;). This policy explains what information we collect
          through the website, how we use it and the choices you have.
          Questions about it can be sent to {mail}.
        </p>

        <h2 id="what-we-collect">Information we collect</h2>
        <p>
          <strong>Information you send us.</strong> When you use the contact
          form, we collect your name, your email address and your message, and
          your company if you give it. If you email us directly, we receive whatever your email
          contains.
        </p>
        <p>
          <strong>Technical information.</strong> Like most websites, our
          hosting provider records basic request data, such as your IP
          address, browser type, the page requested and the time, to deliver
          the website and protect it from abuse. When you submit the contact
          form, your IP address is also held briefly in the server&rsquo;s
          memory to limit repeated submissions. It is not saved with your
          message.
        </p>
        <p>
          <strong>Health information.</strong> Please do not send patient
          information, or any other health information about an individual,
          through the form or by email. We do not need it to reply to an
          enquiry.
        </p>

        <h2 id="cookies">Cookies, analytics and tracking</h2>
        <p>
          The website does not set cookies, does not use analytics or
          advertising tools, and does not load content from other companies&rsquo;
          servers. Fonts and images are served from our own domain.
        </p>
        <p>
          <strong>Do Not Track.</strong> We do not track visitors over time or
          across other websites, and we do not allow third parties to do so
          through our website. For that reason the website does not change its
          behaviour when a browser sends a Do Not Track signal.
        </p>

        <h2 id="how-we-use">How we use information</h2>
        <ul>
          <li>To reply to your enquiry and continue the conversation you started.</li>
          <li>
            To scope and provide services you ask about, and to keep records of
            our business correspondence.
          </li>
          <li>To run the website securely and prevent spam and abuse.</li>
          <li>To meet our legal obligations.</li>
        </ul>
        <p>
          We do not sell personal information, use it for advertising, or add
          you to a mailing list unless you ask us to. We do not share personal
          information with third parties for their own direct-marketing
          purposes.
        </p>

        <h2 id="sharing">Who we share it with</h2>
        <p>
          We use a small number of service providers to run the website and
          handle email. They process information on our behalf:
        </p>
        <ul>
          <li>
            <strong>Vercel Inc.</strong> hosts the website.
          </li>
          <li>
            <strong>HubSpot, Inc.</strong> stores contact-form enquiries in our
            customer relationship management system and notifies us by email.
          </li>
          <li>
            <strong>Google</strong> (Google Workspace) hosts our email.
          </li>
        </ul>
        <p>
          Messages that reach our inbox are read only by {company.legalName}{" "}
          Our service providers store and process information in the United
          States and may also process it in other countries where they operate.
        </p>
        <p>
          If you book a call, you do so on Calendly, which collects your name,
          email address and any answers you give and shares them with us.
          Calendly&rsquo;s own privacy policy applies to that booking.
        </p>
        <p>
          We may also disclose information if the law requires it, to protect
          our rights or the safety of others, or as part of a merger,
          acquisition or sale of assets, in which case the information would
          remain protected by this policy.
        </p>

        <h2 id="retention">How long we keep it</h2>
        <p>
          We keep enquiries and related correspondence in our email and CRM
          for as long as we need
          them to reply, to carry on any business relationship you start with
          us, and to keep reasonable business records. Our hosting provider
          keeps request logs for a limited period under its own settings. You
          can ask us to delete your enquiry at any time.
        </p>

        <h2 id="your-choices">Your choices</h2>
        <p>
          You can ask us to show you the information we hold about you, to
          correct it, or to delete it, by emailing {mail}. We may ask you to
          confirm the request from the email address you used to contact us.
        </p>

        <h2 id="security">Security</h2>
        <p>
          The website is served only over HTTPS, and access to our inbox and
          service accounts is limited to {company.legalName} No method of
          sending or storing information is completely secure, so we cannot
          guarantee absolute security.
        </p>

        <h2 id="children">Children</h2>
        <p>
          The website is intended for businesses and professionals. It is not
          directed to children under 13, and we do not knowingly collect their
          personal information. If you believe a child has sent us
          information, contact us and we will delete it.
        </p>

        <h2 id="changes">Changes to this policy</h2>
        <p>
          If we change this policy, we will post the new version on this page
          and update the date at the top.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          {company.legalName} &middot; {mail}
        </p>
        <p>
          See also our <Link href="/terms">terms of service</Link>.
        </p>
      </LegalDocument>
    </>
  );
}
