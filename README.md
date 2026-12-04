# Nasken AI website

Source for [nasken.ai](https://nasken.ai), the website of Nasken AI Private Limited.

Nasken AI is an AI and software engineering company. The site presents two things:

- **Services:** consulting and contract engineering, usually starting with a fixed-fee, two-week technical assessment.
- **Products:** two healthcare AI products in active development and open to pilot partners. One is post-discharge remote patient monitoring; the other is a toolkit that converts legacy clinical data into FHIR.

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Lucide icons, and deployed on Vercel.

## Getting started

Requires Node.js 18.17 or later.

```bash
git clone https://github.com/NaskenAI/nasken-ai.git
cd nasken-ai
npm install
cp .env.example .env.local   # then fill in the values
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

The contact form sends email through [Resend](https://resend.com). Set these in `.env.local` for local work and in the Vercel project settings for production.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes | Resend API key |
| `CONTACT_TO_EMAIL` | Yes | Inbox that receives form submissions |

If either is missing, `/api/contact` returns a 500 error. The form then shows an error telling the visitor to email `info@nasken.ai` directly.

The sender address (`FROM_ADDRESS` in `app/api/contact/route.ts`) must belong to a domain verified in Resend.

## Pages

| Route | Content |
|---|---|
| `/` | Hero, who we help, key facts, services (tabbed), platforms, healthcare products, why work with us, contact form |
| `/services` | Technical assessment, detailed service areas, engagement models |
| `/about` | Company overview, vision, products in development, how we build clinical software |
| `/contact` | Contact form; `?subject=services` (or `healthcare`, `careers`, `partnership`, `general`) preselects a topic |

## Project structure

```
app/
  layout.tsx            Root layout: font, metadata, navbar, footer
  page.tsx              Home page
  services/page.tsx     Services
  about/page.tsx        About
  contact/page.tsx      Contact
  api/contact/route.ts  Contact form handler (validation, honeypot, rate limit, Resend)
  globals.css           Global styles, scroll-reveal and reduced-motion rules
components/
  servicesData.ts       Services, audiences, platforms, stats and trust points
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

- **Services, audiences, platforms and stats:** edit `components/servicesData.ts`. The home page, `/services`, the navbar and the footer all read from this file. Keep stats and platforms literally true.
- **Product descriptions:** edit `app/page.tsx` (`focusBlocks`) and `app/about/page.tsx`.
- **Contact topics:** edit `subjectOptions` in `components/ContactForm.tsx`. Add any new topic to the `SUBJECTS` map in `app/api/contact/route.ts` too; the server rejects topics that aren't in it.
- **Site metadata:** set in `app/layout.tsx`. Each page also exports its own `metadata`.

## Design

- **Font:** Plus Jakarta Sans for headings and body text, loaded with `next/font`.
- **Colours** (defined in `tailwind.config.ts`):
  - Ink `#0B1F2A`: text and dark sections
  - Teal `#0E7C7B`: brand and accents
  - Coral `#F26C5A`: used sparingly for status labels
- **Layout:** dark hero and page banners, white navbar, light content sections, dark footer.
- **Motion:** sections fade in on scroll. Everything is visible without JavaScript, and animation is turned off for visitors whose device is set to reduce motion.

## Deployment

The site deploys on [Vercel](https://vercel.com). Import the repository, add the environment variables above and deploy. With Vercel's GitHub integration, pushes to `main` deploy to production. The custom domain is set under **Settings → Domains**.

## Before launch

- Replace the `#` placeholder social links in `components/Footer.tsx`.
- Add privacy policy and terms pages and update the footer links. The contact form's "Privacy Policy" link also points to `#`.
- Add an Open Graph image (`public/og-image.png`, 1200×630).

## Licence

© 2026 Nasken AI Private Limited. All rights reserved.
CIN: U58200KA2026PTC218628

Questions: info@nasken.ai
