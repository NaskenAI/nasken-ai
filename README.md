# Nasken AI website

Source for [nasken.ai](https://nasken.ai), the website of Nasken Inc.

Nasken AI is an AI and data engineering company for healthcare organisations and health insurers. The site presents two things:

- **Services:** three published service lines (AI readiness and governance, workflow and document automation, data engineering and integration), usually starting with a fixed-fee, 2–4 week assessment.
- **Product:** a toolkit that converts legacy clinical data into FHIR, in active development and open to pilot partners.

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
| `/` | Hero, who we help, services (tabbed), platforms, FHIR toolkit, why work with us, contact form |
| `/services` | Service lines, who we work with, engagement models, email call to action |
| `/about` | Company overview and founder, vision, product in development, how we build |
| `/contact` | Booking link, contact form, email and LinkedIn |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Project structure

```
app/
  layout.tsx            Root layout: font, metadata, navbar, footer
  page.tsx              Home page
  services/page.tsx     Services
  about/page.tsx        About
  contact/page.tsx      Contact
  privacy/page.tsx      Privacy policy
  terms/page.tsx        Terms of service
  api/contact/route.ts  Contact form handler (validation, honeypot, rate limit, HubSpot)
  globals.css           Global styles, scroll-reveal and reduced-motion rules
components/
  company.ts            Legal entity, email, LinkedIn, booking link, legal-page dates
  LegalDocument.tsx     Shared layout for the privacy policy and terms
  servicesData.ts       Services (with published flag), audiences, engagement models, platforms, trust points
  ServiceDemoLink.tsx   Demo / related-work link under each service
  serviceIcons.ts       Icon for each service
  Navbar.tsx            Sticky nav with dropdowns, section highlighting, mobile menu
  Footer.tsx            Footer links
  Hero.tsx              Home hero and example assessment card
  PageHeader.tsx        Dark banner used at the top of inner pages
  ServiceTabs.tsx       Tabbed services section on the home page
  ServiceBlocks.tsx     Full service blocks on /services
  ContactForm.tsx       Contact form (home page and /contact)
  RevealObserver.tsx    Fades sections in as they scroll into view
  BackToTop.tsx         Back-to-top button
public/                 Static assets
```

## Editing content

- **Services, audiences and platforms:** edit `components/servicesData.ts`. The home page, `/services`, the navbar and the footer all read from this file. Keep platforms literally true. Edge AI and AI cost optimisation are written but have `published: false`, so they appear nowhere; publish a service only once it has a demo to link to (search for `TODO(demo)`). When you publish one, also update the descriptions in `app/layout.tsx` and `app/services/page.tsx`, which name the published services.
- **Product description:** edit `app/page.tsx` (`focusBlock`) and `app/about/page.tsx`.
- **Site metadata:** set in `app/layout.tsx`. Each page also exports its own `metadata`.
- **Company details and links:** the legal entity, contact email, LinkedIn URL, governing law and the Calendly booking link live in `components/company.ts`. The footer, legal pages and booking buttons read from it. The footer shows LinkedIn only; add other networks there when real pages exist.
- **Booking:** "Book a call" buttons are plain outbound links to Calendly. Don't embed Calendly's widget or script; the privacy policy says the site sets no cookies and loads nothing from other companies' servers.
- **Legal pages:** `/privacy` and `/terms`, linked from the footer and the contact form. The privacy policy names the services that handle visitor data (Vercel, HubSpot, Google Workspace, and Calendly for bookings) and says the site sets no cookies and runs no analytics. If you add analytics, a chat widget, a new form or email provider, or anything else that receives visitor data, update the policy and `privacyLastUpdated` in `components/company.ts` in the same change. The terms use `legalLastUpdated`.

## Design

- **Font:** Plus Jakarta Sans for headings and body text, loaded with `next/font`.
- **Colours** (defined in `tailwind.config.ts`):
  - Ink `#0B1F2A`: text and dark sections
  - Teal `#0E7C7B`: brand and accents
  - Coral `#F26C5A`: used sparingly for status labels
- **Layout:** dark hero and page banners, white navbar, light content sections, dark footer.
- **Motion:** sections fade in on scroll. Everything is visible without JavaScript, and animation is turned off for visitors whose device is set to reduce motion.

## Deployment

The site deploys on [Vercel](https://vercel.com). Import the repository and deploy; no environment variables are required. With Vercel's GitHub integration, pushes to `main` deploy to production. The custom domain is set under **Settings → Domains**.

## Before launch

- Add an Open Graph image (`public/og-image.png`, 1200×630).

## Licence

© 2026 Nasken Inc. All rights reserved.

Questions: info@nasken.ai
