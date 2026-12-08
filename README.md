# nasken.ai

Source for [nasken.ai](https://www.nasken.ai), the website of Nasken, the AI, software engineering and cloud consulting practice of Nasken Inc., Boston.

Healthcare work is handled by Nasken Health at [naskenhealth.com](https://www.naskenhealth.com), a separate site and repository.

## What the site covers

- **Services:** two-week technical assessment; custom AI agents and RAG systems; AI agent setup and evals; software and cloud engineering; CRM and workflow automation.
- **About:** the company and the founder, Sandesh GV.
- **Contact:** info@nasken.ai, or a 30-minute call booked through Calendly.

The site has no contact form, no analytics and no third-party scripts.

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Lucide icons, and deployed on Vercel.

## Getting started

Requires Node.js 18.17 or later.

```bash
git clone https://github.com/NaskenAI/nasken-ai.git
cd nasken-ai
npm install
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check |

No environment variables are needed.

## Pages

| Route | Content |
|---|---|
| `/` | Hero, services, platforms, contact |
| `/about` | Company and founder |
| `/contact` | Email and booking link |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

Redirects are in `next.config.js`: `/services` goes to `/#services` and `/products` to `/` (both 301); `/training` and `/workshops` go to `/`.

## Editing content

- **Services and platforms:** `components/servicesData.ts`. This is approved copy; name only the platforms listed there.
- **Company details and links:** `components/company.ts` holds the legal name, address, email, LinkedIn URLs, the naskenhealth.com link and the Calendly booking URL. Every booking button reads `company.booking`; keep `utm_source=naskenai` on it.
- **Booking:** plain outbound links that open in a new tab. Don't embed Calendly's widget or load its script.
- **Site metadata:** `app/layout.tsx`. Each page also exports its own `metadata`.
- **Legal pages:** `/privacy` and `/terms`, built with `components/LegalDocument.tsx`. If you add anything that receives visitor data, update the privacy policy and `legalLastUpdated` in `components/company.ts` in the same change.

## Deployment

The site deploys on [Vercel](https://vercel.com). Pushes to `main` deploy to production.

## Licence

© 2026 Nasken Inc. All rights reserved.

Questions: info@nasken.ai
