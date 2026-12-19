# Changelog

All notable changes to EVOTRIX are documented in this file.

## [Unreleased]
### Phase 9–10 — GitHub Push & Handover
- Pushed `main` and `develop` branches to `https://github.com/VenkateshNilelu/EvoTrix`.
- Documented final handover, Supabase setup, and Vercel GitHub App linking instructions.

### Phase 8 — Quality Assurance
- Added Playwright E2E suite (`tests/e2e/evotrix.spec.ts`) covering all 16 public routes, 5 responsive viewports (`320px`–`1440px`), `/admin` auth redirect, `/api/health`, `/manifest.webmanifest`, and enquiry form validation.
- Verified `tsc --noEmit`, `next lint`, 7 Vitest unit tests, 5 Playwright E2E tests, `next build`, and `npm audit --omit=dev`.

### Phase 7 — PWA & Mobile Optimization
- Generated PNG favicon, `apple-touch-icon.png`, `192x192`, `512x512` PWA icons, and horizontal PNG brand exports.
- Added `src/app/manifest.ts`, `public/offline.html`, and safe public-only `public/sw.js` (excluding `/admin` and `/api/*`).

### Phase 6 — Admin Dashboard
- Built `/admin/login` and server-guarded `/admin` dashboard with Server Actions for Enquiries, Portfolio, Services, FAQs, Testimonials, and Site Settings.

### Phase 5 — Supabase Backend
- Added versioned PostgreSQL migration `supabase/migrations/202612190001_initial_schema.sql` with RLS policies across all 8 tables and `supabase/seed.sql`.
- Added typed `Database` definitions, SSR/service-role Supabase clients, `getAdminSession()` server guard, and admin Zod schemas.

### Phase 4 — Public Website
- Built all 16 public routes (`/`, `/about`, `/services`, 6 `/services/[slug]` pages, `/portfolio`, `/portfolio/[slug]`, `/process`, `/contact`, `/get-a-quote`, `/privacy-policy`, `/terms-and-conditions`).
- Added shared Zod-validated `EnquiryForm`, `/api/enquiries` with honeypot + rate limiting, responsive header drawer, and footer.
- Added unit tests for `enquirySchema`.

### Phase 3 — Application Foundation
- Configured Next.js 15 App Router, TypeScript strict, Tailwind CSS v4, ESLint, Prettier, Vitest, Playwright, and security headers.
- Added `/api/health`, global error/404 boundaries, structured logger, CI workflow, and unit test baseline.

### Phase 2 — Brand Identity & Design
- Created 3 geometric E+V SVG logo concepts (`brand/concepts/`), selected Isometric Prism (Concept B).
- Exported SVG variants (`evotrix-icon.svg`, `evotrix-horizontal-dark.svg`, `evotrix-horizontal-light.svg`, `evotrix-mono.svg`).
- Documented WCAG-verified color tokens, typography, wireframes, and component inventory (`brand/BRAND_GUIDE.md`, `brand/WIREFRAMES.md`).

### Phase 1 — Project Governance
- Initialized Git repository (`main`) and remote `origin`.
- Added `.gitignore`, `.env.example`, `AGENTS.md`, and core project documentation.
- Added `.agents/agents/`, `.agents/skills/`, and `.agents/workflows/`.

### Phase 0 — Project Discovery
- Audited local environment, Node.js/npm, Git, Vercel MCP, and Supabase status.
- Defined initial sitemap, architecture, brand direction, and phase plan.
