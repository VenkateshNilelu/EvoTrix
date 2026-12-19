# EVOTRIX — Task Tracker

## Phase 0 — Project Discovery
- [x] Inspect workspace, CLIs, and integrations
- [x] Deliver Phase 0 report and obtain owner approval

## Phase 1 — Project Governance
- [x] Initialize Git, `.gitignore`, `.env.example`
- [x] Create `AGENTS.md` and core documentation
- [x] Create `.agents/agents/`, `.agents/skills/`, `.agents/workflows/`
- [x] Validate discoverability and commit checkpoint
- [x] Obtain owner approval to start Phase 2

## Phase 2 — Brand Identity & Design
- [x] Create 3 geometric E+V logo concepts + brand guide + wireframes
- [x] Export SVG logo variants (dark, light, icon, monochrome)

## Phase 3 — Application Foundation
- [x] Initialize Next.js, TypeScript, Tailwind, ESLint, Vitest, Playwright
- [x] Verify local build and commit Phase 3 checkpoint

## Phase 4 — Public Website
- [x] Build Homepage, About, Services (overview + 6 subpages), Portfolio + detail, Process, Contact, Get a Quote, Privacy, Terms
- [x] Verify typecheck, lint, unit tests, and production build

## Phase 5 — Supabase Backend
- [x] Write SQL migrations, RLS policies, auth, and enquiry/admin schemas
- [ ] Apply migrations & test multi-role authorization against live Supabase (pending credentials)

## Phase 6 — Admin Dashboard
- [x] Build protected `/admin/login` and `/admin` CRUD for enquiries, portfolio, services, FAQs, testimonials, settings

## Phase 7 — PWA & Mobile Optimization
- [x] Manifest, PNG icons (`192x192`, `512x512`, apple-touch-icon, favicon), safe public-only service worker, offline fallback

## Phase 8 — Quality Assurance
- [x] Typecheck, lint, Vitest unit tests, Playwright E2E/responsive/a11y/security checks, production build, and dependency audit

## Phase 9–10 — Vercel Deployment & Handover
- [x] Push `main` and `develop` branches to GitHub (`https://github.com/VenkateshNilelu/EvoTrix`)
- [ ] Link `VenkateshNilelu/EvoTrix` in Vercel Dashboard (blocked by `repo_no_access` on Vercel GitHub App) & deploy preview
- [ ] Configure Supabase env vars in `.env.local` and Vercel, apply `supabase/migrations/202612190001_initial_schema.sql`
- [ ] Owner approval for production promotion & `evotrix.co` DNS
