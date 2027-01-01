# Nasken website

Source for [nasken.ai](https://nasken.ai), the website of Nasken Inc.

Nasken is an AI and data engineering company for healthcare and health insurance. The site presents:

- **Services:** three published service lines (AI readiness and governance, workflow and document automation, data engineering and integration), usually starting with a fixed-fee, two-week assessment.
- **Industries and resources:** who we work with, and free guides, templates and tools.

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Lucide icons, and deployed on Vercel.

## Getting started

Requires Node.js 18.17 or later.

```bash
git clone https://github.com/NaskenAI/nasken-ai.git
cd nasken-ai
npm install
cp .env.example .env.local   # optional; see Environment variables
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check |

## Environment variables

The contact form submits enquiries to a HubSpot form through HubSpot's unauthenticated Forms API v3 (`api.hsforms.com`). HubSpot stores each enquiry as a contact and sends the notification email.

The portal ID and form GUID are public identifiers, so the live values are built into `app/api/contact/route.ts`. No environment variables are required. To point the form at a different HubSpot form (for example, for testing), set these in `.env.local` or in the Vercel project settings:

| Variable | Required | Purpose |
|---|---|---|
| `HUBSPOT_PORTAL_ID` | No | Overrides the HubSpot account (portal) ID |
| `HUBSPOT_FORM_GUID` | No | Overrides the HubSpot form ID |

If HubSpot rejects a submission, the route logs the status and response body and returns a 502.

The form collects name, email, company (optional) and message, nothing else. The HubSpot form must have fields with the internal names `email`, `firstname`, `lastname`, `company` and `message`, none of its other fields may be required, and its captcha must be off. HubSpot does no spam checking on API submissions, so the route keeps its own honeypot field and per-IP rate limit. No HubSpot tracking cookie (`hutk`) is sent; the site sets no cookies.

## Pages

| Route | Content |
|---|---|
| `/` | Hero, how we work, services, who we work with, common questions, founder, call to action |
| `/industries` | Healthcare providers, health tech companies, health insurers, and rural hospitals and clinics (with our rural commitments) |
| `/resources/ai-vendor-questions` | Guide to choosing an AI tool, with a free Excel scorecard |
| `/resources/ai-pilot-plan` | Guide to planning an AI pilot, with a free Excel planner. The example figures on the page match the ones in the file |
| `/for/health-insurers`, `/for/clinics-and-hospitals`, `/for/health-tech-companies` | A page for each type of customer: when to call, three starter projects, common questions. Text is in `components/customersData.ts` |
| `/assessment` | The two-week assessment: what we look at, what you get, an example finding, who it suits |
| `/services` | Service lines, ways to work with us, work delivered, questions agencies ask |
| `/rural-health` | What we're building for rural hospitals and clinics and its status, our commitments, free guides, state rural health programs |
| `/resources` | Guides, templates and tools, with type and audience filters (`?type=&audience=`). The full list shows without JavaScript |
| `/resources/ai-inventory-template` | Guide and free Excel template for Massachusetts health insurers. The file is in `public/templates/` |
| `/resources/cms-0057-f-deadlines` | Guide to the CMS prior authorization rule by plan type, with a free Excel checklist |
| `/resources/ai-scribe-note-check` | Guide to reviewing AI scribe notes, with a free Excel review sheet |
| `/resources/choose-healthcare-ai-consultant`, `/resources/chatgpt-patient-information`, `/resources/ai-scribe-patient-consent-massachusetts`, `/resources/ai-coverage-denials`, `/resources/clinic-ai-policy` | Question pages: one plain question each, with the short answer first and links to the official rules |
| `/boston` | Healthcare AI consulting in Boston and Massachusetts, with the state and federal rules that apply |
| `/about` | Company facts, partner programs, founder, how we staff and run work, milestones |
| `/government` | Registrations, projects, credentials and contact details for government buyers and prime contractors |
| `/government/capability-statement` | One-page capability statement that prints on US Letter. No PDF until the registration codes are in |
| `/security` | How client data is handled. Other pages link here instead of repeating it |
| `/accessibility`, `/ai-use` | Accessibility target and how to report a problem; how we use AI |
| `/contact` | Booking link, email, contact form, FAQ |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Project structure

```
app/
  layout.tsx            Root layout: font, metadata, navbar, footer
  page.tsx              Home page
  industries/page.tsx   Industries
  services/page.tsx     Services
  rural-health/page.tsx Rural health
  resources/page.tsx    Resources
  about/page.tsx        About
  contact/page.tsx      Contact
  privacy/page.tsx      Privacy policy
  terms/page.tsx        Terms of service
  api/contact/route.ts  Contact form handler (validation, honeypot, rate limit, HubSpot)
  sitemap.ts            /sitemap.xml (list each published page here)
  robots.ts             /robots.txt (points crawlers to the sitemap)
  opengraph-image.tsx   Link-preview image (1200×630), generated at build time
  globals.css           Global styles and reduced-motion rules
components/
  company.ts            Legal entity, email, LinkedIn, GitHub, booking link, legal-page dates
  siteData.ts           Menu, industries, security practices, founder, projects, milestones, partner programs, resources, FAQs
  servicesData.ts       Services (with published flag)
  ResourceHub.tsx       Filters and cards on /resources
  JsonLd.tsx            Structured data for the home page and /about
  ui.tsx                Shared building blocks: buttons, links, section headers, split sections, call-to-action band
  LegalDocument.tsx     Shared layout for the privacy policy and terms
  Navbar.tsx            Sticky nav and mobile menu
  Footer.tsx            Footer links
  Hero.tsx              Home hero and example assessment card
  PageHeader.tsx        Light banner at the top of inner pages
  ContactForm.tsx       Contact form (/contact)
public/                 Static assets
```

## Editing content

- **Services:** edit `components/servicesData.ts`. The home page and `/services` read from this file. Edge AI and AI cost optimisation are written but have `published: false`, so they appear nowhere; publish a service only once it has a demo to link to (search for `TODO(demo)`). When you publish one, also update the descriptions in `components/seo.ts` and `app/services/page.tsx`, which name the published services.
- **Tools we've built:** scribecheck and the FHIR toolkit are named only as examples in `components/servicesData.ts` and `components/siteData.ts`. State each one's real status.
- **Industries, how we work, engagement models, data handling, founder, FAQ:** edit `components/siteData.ts`.
- **Case studies:** there is no page for these now. `/work` and `/products` redirect to the home page. Publish a case study only with the client's written permission.
- **Resources:** add an item to `resources` in `components/siteData.ts`. A guide also needs its own page under `app/resources/`, built from `GuideLayout` or `QuestionLayout` in `components/guide.tsx`, which add the byline, dates and disclaimer. Never change `published`; update `lastReviewed` only after rechecking the sources. Link every number and legal statement to its source. Put templates in `public/templates/`.
- **Company facts:** `components/company.ts` and `components/siteData.ts` hold the registrations, codes, founder credentials, projects and milestones. An empty value is left off every page, so fill in the UEI, CAGE and NAICS codes there when they are known. Then print `/government/capability-statement` to PDF, save it in `public/` and link it from that page. Don't publish a street address.
- **Site metadata:** set in `app/layout.tsx`. Each page also exports its own `metadata`. Keep titles under about 60 characters and descriptions under about 155, with the search term first, so search results show them whole. `components/JsonLd.tsx` outputs schema.org structured data on the home page and `/about`.
- **Search engines:** when you add a page, add its path and date to `app/sitemap.ts`.
- **Company details and links:** the legal entity, contact email, LinkedIn URL, governing law and the Calendly booking link live in `components/company.ts`. The footer, legal pages and booking buttons read from it. The footer shows LinkedIn only; add other networks there when real pages exist.
- **Booking:** "Book a call" buttons are plain outbound links to Calendly. Don't embed Calendly's widget or script; the privacy policy says the site sets no cookies and loads nothing from other companies' servers.
- **Legal pages:** `/privacy` and `/terms`, linked from the footer and the contact form. The privacy policy names the services that handle visitor data (Vercel, HubSpot, Google Workspace, and Calendly for bookings) and says the site sets no cookies and runs no analytics. If you add analytics, a chat widget, a new form or email provider, or anything else that receives visitor data, update the policy and `privacyLastUpdated` in `components/company.ts` in the same change. The terms use `legalLastUpdated`.

## Design

- **Font:** Plus Jakarta Sans for headings and body text, stored in `assets/fonts/` and loaded with `next/font/local`, so builds don't depend on Google Fonts.
- **Colours** (defined in `tailwind.config.ts`):
  - Ink `#0B1F2A`: text and dark sections
  - Teal `#0E7C7B`: brand and accents
  - Coral `#F26C5A`: used sparingly for status labels
- **Layout:** white navbar, dark home hero, light page banners, alternating white and light grey sections, dark call-to-action band and footer.
- **Motion:** none beyond hover colours; animation is turned off for visitors whose device is set to reduce motion.

## Deployment

The site deploys on [Vercel](https://vercel.com). Import the repository and deploy; no environment variables are required. With Vercel's GitHub integration, pushes to `main` deploy to production. The custom domain is set under **Settings → Domains**.

## Licence

© 2026 Nasken Inc. All rights reserved.

Questions: info@nasken.ai
