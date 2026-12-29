# Real Estate Software

Marketing website and CMS for **Real Estate Software** — an AI-powered real estate CRM and sales operations platform built for Indian real estate teams.

Powered by [Astro](https://astro.build/) (server-rendered) and [EmDash CMS](https://docs.emdashcms.com/), deployed on Cloudflare Workers with Cloudflare D1 and KV.

## Features & Stack

- **Framework:** Astro 7 (`output: "server"`) with React integration
- **CMS:** EmDash (`emdash`, `@emdash-cms/cloudflare`) with modular content blocks and `/_emdash/admin`
- **Deployment & Storage:** Cloudflare Workers (`wrangler.jsonc`), D1 database (`DB`), and KV (`SESSION`)
- **Styling & Icons:** Custom CSS design tokens (`src/styles/tokens.css`, `src/styles/theme.css`) with native `light-dark()` light/dark mode support, Inter + Playfair Display typography, and Phosphor icons (`astro-iconset`)
- **SEO:** Canonical URLs, Open Graph / Twitter metadata, JSON-LD structured data, and dynamic `/sitemap.xml`

## Pages & Routes

| Route | Source | Description |
|---|---|---|
| `/` | `src/pages/index.astro` | Modular homepage (Hero, Problem, AI Features, Operations Hub, How It Works, Integrations, Security, FAQ, CTA) |
| `/features/[slug]` | `src/pages/features/[slug].astro` | Feature detail pages |
| `/integrations` | `src/pages/integrations.astro` | Telephony, WhatsApp Business API, email, and ad platform integrations |
| `/compare/real-estate-crm-vs-generic-crm` | `src/pages/compare/real-estate-crm-vs-generic-crm.astro` | Comparison: Real Estate CRM vs. Generic CRM |
| `/compare/real-estate-software-vs-excel-whatsapp` | `src/pages/compare/real-estate-software-vs-excel-whatsapp.astro` | Comparison: Real Estate Software vs. Excel & WhatsApp |
| `/demo` | `src/pages/demo.astro` | Book a Free Demo page |
| `/contact` | `src/pages/contact.astro` | Contact options page |
| `/[slug]` | `src/pages/[slug].astro` | Dynamic CMS-authored pages |
| `/api/enquiries` | `src/pages/api/enquiries.ts` | Lead/demo enquiry submission endpoint |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Dynamic XML sitemap |
| `/_emdash/admin` | EmDash integration | Admin UI for editing pages, menus, media, and settings |

## Project Structure

```text
├── astro.config.mjs       # Astro, EmDash D1, fonts, and Phosphor iconset config
├── wrangler.jsonc         # Cloudflare Workers, D1, KV, and cron config
├── seed/seed.json         # EmDash schema, menus, site settings, and seeded content
├── public/                # Static assets, brand marks, and integration logos
└── src/
    ├── components/
    │   ├── blocks/        # Modular marketing blocks (Hero, Features, Split, FAQ, CTA, etc.)
    │   ├── ComparePage.astro
    │   ├── DemoEnquiryModal.astro
    │   ├── MarketingBlocks.astro
    │   └── PageView.astro
    ├── layouts/Base.astro # Shared shell, navigation menus, theme toggle, SEO/JSON-LD
    ├── pages/             # Server-rendered Astro routes and API endpoints
    ├── styles/            # Design tokens (tokens.css) and site styling (theme.css)
    └── worker.ts          # Cloudflare Worker entrypoint
```

## Getting Started

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

The site runs at `http://localhost:4321` and the EmDash admin UI is available at `http://localhost:4321/_emdash/admin`.

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the Astro dev server |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Build and deploy to Cloudflare Workers (`astro build && wrangler deploy`) |
| `npm run typecheck` | Run `astro check` |
| `npx emdash types` | Regenerate `emdash-env.d.ts` types from a running site |
