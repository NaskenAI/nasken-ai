# Nasken website

Source for [nasken.ai](https://nasken.ai), the website of Nasken Inc.

Nasken is an AI and data engineering company for healthcare and health insurance. The site presents:

- **Services:** three published service lines (AI readiness and governance, workflow and document automation, data engineering and integration), usually starting with a fixed-fee, two-week assessment.
- **Industries and resources:** who we work with, and free guides, templates and tools.

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Lucide icons, and deployed on Vercel.

## Getting started

Requires Node.js 18.17 or later. Running the tests needs 20.19 or later, or 22.12 or later.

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
| `npm test` | Run the tests for the project demos |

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
| `/` | Hero, how we work, services, what we're building, who we work with, common questions, call to action |
| `/projects` | Every project we're building, what the status labels mean, how we build |
| `/projects/scribecheck`, `/projects/evidence-checker`, `/projects/policy-to-rules`, `/projects/payer-data-scorecard`, `/projects/prior-authorization-metrics` | One page per project, from `app/projects/[slug]/page.tsx`. The last three have a working demo on the page |
| `/who-we-work-with` | Healthcare providers, health tech companies, health insurers, and government and public health: common problems, typical first step, and a link to the page for each. `/industries` redirects here |
| `/resources/ai-vendor-questions` | Guide to choosing an AI tool, with a free Excel scorecard |
| `/resources/ai-pilot-plan` | Guide to planning an AI pilot, with a free Excel planner. The example figures on the page match the ones in the file |
| `/for/health-insurers`, `/for/clinics-and-hospitals`, `/for/health-tech-companies` | A page for each type of customer: when to call, three starter projects, common questions. Text is in `components/customersData.ts` |
| `/assessment` | The two-week assessment: what we look at, what you get, an example finding, who it suits |
| `/services` | Service lines, ways to work with us, work delivered, questions agencies ask |
| `/resources` | Guides, templates and tools, with a search box and topic, type and audience filters (`?topic=&type=&audience=&q=`). The full list shows without JavaScript |
| `/resources/ai-inventory-template` | Guide and free Excel template for Massachusetts health insurers. The file is in `public/templates/` |
| `/resources/cms-0057-f-deadlines` | Guide to the CMS prior authorization rule by plan type, with a free Excel checklist |
| `/resources/ai-scribe-note-check` | Guide to reviewing AI scribe notes, with a free Excel review sheet |
| `/resources/choose-healthcare-ai-consultant`, `/resources/chatgpt-patient-information`, `/resources/ai-scribe-patient-consent-massachusetts`, `/resources/ai-coverage-denials`, `/resources/clinic-ai-policy` | Question pages: one plain question each, with the short answer first and links to the official rules |
| `/boston` | Healthcare AI consulting in Boston and Massachusetts, with the state and federal rules that apply |
| `/about` | Company facts, partner programs, founder, how we work, milestones |
| `/government` | Government, public health and rural health: what we do and who to contact, what we're building for rural hospitals and clinics and its status, our commitments, funding and Medicare rules in fold-out rows, questions, free guides, partner programs. `/rural-health` redirects to `#rural-health` |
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
  who-we-work-with/page.tsx  Who we work with
  services/page.tsx     Services
  projects/             All projects, and one template for every project page
  government/           Government, public health and rural health; capability statement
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
  projectsData.ts       Projects we're building: status, copy and published flag
  Accordion.tsx         Fold-out row (plain HTML, works without JavaScript), on /government
  ProjectCard.tsx       Project card with a picture, on /projects and /government
  ProjectTextCard.tsx   Project card without a picture (home page, related projects) and status labels
  ProjectExample.tsx    The made-up example on each project page
  demos/                The three demos. Logic and made-up data are plain functions, with tests in demos.test.ts
  ResourceHub.tsx       Search, filters and cards on /resources
  ResourceCover.tsx     The picture on each resource and project card, drawn as inline SVG
  PageArt.tsx           Pictures for the /about header and the rural health section of /government
  IconTile.tsx          Small square with an icon, beside card headings
  resourceTopics.ts     Topics on /resources, their colours and which resource belongs to each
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
- **Projects:** edit `components/projectsData.ts`. The menu, `/projects`, the project pages, the home page section and the sitemap all read from it. (`projects` in `siteData.ts` is different: that is finished client work.)
  - **Change a status:** edit `statuses` on the project. For scribecheck, edit the `scribecheck` object at the top of the file (`statuses` and `statusText`), which other pages read too. "Early demo" needs a working demo with passing tests, and "Working prototype" needs code that runs today. Also update "Where it stands" and, if there is now something to try, `canTry`.
  - **Publish or hide:** set `published`. `false` removes the project from the menu, the hub, the home page, the sitemap and related projects, and its address returns a 404.
  - **Add one:** add an entry, then an example in `components/ProjectExample.tsx`. A demo goes in `components/demos/` and is listed in the page template. Never name or link to a private repository.
- **Other tools:** the FHIR toolkit is named in `components/servicesData.ts` and `components/siteData.ts`. State its real status.
- **Industries, how we work, engagement models, data handling, founder, FAQ:** edit `components/siteData.ts`.
- **Case studies:** there is no page for these now. `/work` and `/products` redirect to `/projects`. Publish a case study only with the client's written permission.
- **Resources:** add an item to `resources` in `components/siteData.ts`. A guide also needs its own page under `app/resources/`, built from `GuideLayout` or `QuestionLayout` in `components/guide.tsx`, which add the byline, dates and disclaimer. Never change `published`; update `lastReviewed` only after rechecking the sources. Link every number and legal statement to its source. Put templates in `public/templates/`.
- **Resource topics and pictures:** a resource is known by its slug, the last part of its `href` without the file ending (`ai-pilot-planner` for `/templates/ai-pilot-planner.xlsx`). Give it a topic in `topicBySlug` in `components/resourceTopics.ts`; one that isn't listed goes under "Choosing and testing AI". Draw its picture under the same slug in `covers` in `components/ResourceCover.tsx`, on a 400×240 canvas, using the topic's colours; without one, the card shows a plain block of its topic's colour. Pictures repeat facts from the guides and templates, so change both together.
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
  - Teal `#0E7C7B`: brand, accents and status labels
  - Blue `#1F4E79` and its lighter shades: pictures and the AI scribes topic
  - Sand `#D3A550`: the only warm colour, for errors, warnings, failed checks and small highlights. Say it in words too, such as "Fail", so the meaning never depends on colour
  - Ink, teal and blue lead. No pink or red anywhere, including Tailwind's built-in `red`, `rose`, `pink` and `amber`
  - Topic colours for `/resources` are in `components/resourceTopics.ts`, not the Tailwind config: blue for AI scribes, teal for insurance rules, sand for choosing and testing AI, navy for clinic staff rules
- **Pictures:** the pictures on resource and project cards are in `components/ResourceCover.tsx`, and the page header pictures are in `components/PageArt.tsx`. All are inline SVG.
- **Layout:** white navbar, dark home hero, light page banners, alternating white and light grey sections, dark call-to-action band and footer.
- **Motion:** none beyond hover colours; animation is turned off for visitors whose device is set to reduce motion.

## Deployment

The site deploys on [Vercel](https://vercel.com). Import the repository and deploy; no environment variables are required. With Vercel's GitHub integration, pushes to `main` deploy to production. The custom domain is set under **Settings → Domains**.

## Licence

© 2026 Nasken Inc. All rights reserved.

Questions: info@nasken.ai
