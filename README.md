# Nasken AI website

Source for [nasken.ai](https://nasken.ai), the website of Nasken Inc.

Nasken AI is an AI and data engineering company for healthcare and health insurance. The site presents:

- **Services:** three published service lines (AI readiness and governance, workflow and document automation, data engineering and integration), usually starting with a fixed-fee, two-week assessment.
- **Products:** scribecheck (open source), a FHIR interoperability toolkit (in development, open to pilot partners) and ThoughtLog (in development).
- **Industries, our work and resources:** who we work with, published work, and white papers, blog posts and podcast episodes once there are any.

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
| `/` | Hero, what we've built, how we work, services, who we work with, common questions, founder, call to action |
| `/industries` | Healthcare providers, health tech companies, health insurers, and rural hospitals and clinics (with our rural commitments) |
| `/resources/ai-vendor-questions` | Guide to choosing an AI tool, with a free Excel scorecard |
| `/resources/ai-pilot-plan` | Guide to planning an AI pilot, with a free Excel planner. The example figures on the page match the ones in the file |
| `/for/health-insurers`, `/for/clinics-and-hospitals`, `/for/health-tech-companies`, `/for/rural-health` | A page for each type of customer: when to call, three starter projects, common questions. Text is in `components/customersData.ts` |
| `/assessment` | The two-week assessment: what we look at, what you get, an example finding, who it suits |
| `/services` | Service lines, engagement models, how we handle data |
| `/products` | scribecheck, FHIR interoperability toolkit, ThoughtLog |
| `/work` | Case studies and public comments (each shown once it has entries), open-source code |
| `/resources` | Guides, white papers, blog posts and podcast episodes. Returns 404 and is left out of the menus until `components/resourcesData.ts` has an item |
| `/resources/ai-inventory-template` | Guide and free Excel template for Massachusetts health insurers. The file is in `public/templates/` |
| `/resources/cms-0057-f-deadlines` | Guide to the CMS prior authorization rule by plan type, with a free Excel checklist |
| `/resources/ai-scribe-note-check` | Guide to reviewing AI scribe notes, with a free Excel review sheet |
| `/resources/choose-healthcare-ai-consultant`, `/resources/chatgpt-patient-information`, `/resources/ai-scribe-patient-consent-massachusetts`, `/resources/ai-coverage-denials`, `/resources/clinic-ai-policy`, `/resources/what-is-fhir` | Question pages: one plain question each, with the short answer first and links to the official rules |
| `/boston` | Healthcare AI consulting in Boston and Massachusetts, with the state and federal rules that apply |
| `/about` | Company, founder, commitment to rural healthcare, working principles |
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
  products/page.tsx     Products
  work/page.tsx         Our work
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
  siteData.ts           Menu, how we work, industries, engagement models, data handling, founder, principles, FAQ
  servicesData.ts       Services (with published flag)
  productsData.ts       Products and their status
  workData.ts           Case studies and public comments
  resourcesData.ts      White papers, blog posts, podcast episodes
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

- **Services:** edit `components/servicesData.ts`. The home page and `/services` read from this file. Edge AI and AI cost optimisation are written but have `published: false`, so they appear nowhere; publish a service only once it has a demo to link to (search for `TODO(demo)`). When you publish one, also update the descriptions in `app/layout.tsx` and `app/services/page.tsx`, which name the published services.
- **Products:** edit `components/productsData.ts`. State each product's real status.
- **Industries, how we work, engagement models, data handling, founder, FAQ:** edit `components/siteData.ts`.
- **Case studies and public comments:** add entries to `components/workData.ts`. Each section on `/work` appears once its list has an entry. Publish a case study only with the client's written permission.
- **Resources:** add guides, questions, white papers, blog posts or podcast episodes to `components/resourcesData.ts`. The first entry switches on `/resources` and its menu item; each section appears once it has entries. A guide also needs its own page under `app/resources/`, built from the pieces in `components/guide.tsx`; the sitemap picks it up from the list. A question page works the same way, using `QuestionLayout`. Both layouts add the disclaimer, so don't repeat it in the page. Link every number and legal statement to its source, and recheck the sources when you edit. The author shown is the founder in `components/siteData.ts`. Put PDFs in `public/white-papers/` and templates in `public/templates/`.
- **Site metadata:** set in `app/layout.tsx`. Each page also exports its own `metadata`. Keep titles under about 60 characters and descriptions under about 155, with the search term first, so search results show them whole. `app/layout.tsx` also outputs schema.org structured data built from `company.ts` and the founder in `siteData.ts`.
- **Search engines:** when you add a page, add its path to `app/sitemap.ts`.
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
