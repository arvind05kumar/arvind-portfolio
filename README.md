# Arvind Kumar — Personal Portfolio

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, structured for easy customization from a single typed data file (`src/data/content.ts`).

## Folder Structure

```text
src/
├── app/
│   ├── api/contact/route.ts   # Contact form API (Resend + mailto fallback)
│   ├── globals.css            # Tailwind, marquee & accordion styles
│   ├── layout.tsx             # Fonts (Space Grotesk + Inter), SEO, JSON-LD, Analytics
│   ├── not-found.tsx          # Custom 404 page
│   ├── opengraph-image.tsx    # Dynamic OG image via next/og
│   ├── page.tsx               # Home page (fetches GitHub repos server-side)
│   ├── robots.ts              # robots.txt metadata route
│   └── sitemap.ts             # sitemap.xml metadata route
├── components/
│   ├── layout/                # Navbar, Footer, ScrollProgress
│   ├── sections/              # Hero, About, Projects, FeatureChips, Skills, Experience, Counter, FAQ, Contact
│   └── ui/                    # MotionPrimitives, ResumeModal, CommandPalette, ToastProvider
├── data/
│   └── content.ts             # Single source of truth for all portfolio content
├── hooks/
│   └── useActiveSection.ts    # Active navbar section observer
└── lib/
    └── github.ts              # GitHub REST API repository fetcher
```

## Setup & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure optional environment variables:
   - `NEXT_PUBLIC_FORMSPREE_URL` (Formspree endpoint) OR `RESEND_API_KEY` + `CONTACT_TO_EMAIL`
   - `NEXT_PUBLIC_SITE_URL` (canonical domain for SEO/sitemap)
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build && npm start
   ```

## Editing Content

Edit [`src/data/content.ts`](src/data/content.ts) to update your bio, projects, live links, skills, experience, FAQ, Cal.com URL, coding start date, or social links without modifying any UI components. Search for `TODO:` comments in `src/data/content.ts` to fill in optional links.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add environment variables from `.env.example` in Project Settings → Environment Variables.
4. Deploy.
