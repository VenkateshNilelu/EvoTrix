# EVOTRIX — System Architecture

## Overview
EVOTRIX is a Next.js App Router full-stack application backed by Supabase PostgreSQL & Auth, deployed on Vercel.

## Route Groups
- **Public Marketing & Lead Capture**: `/`, `/about`, `/services`, `/services/[slug]`, `/portfolio`, `/portfolio/[slug]`, `/process`, `/contact`, `/get-a-quote`, `/privacy-policy`, `/terms-and-conditions`.
- **Admin**: `/admin/login` (auth), `/admin` (protected dashboard for enquiries, portfolio, services, FAQs, testimonials, site settings).
- **API**: `/api/enquiries` (validated, rate-limited public POST), `/api/health` (readiness check).

## Data Flow
1. **Public Pages**: Server Components fetch published content from Supabase (with clearly labelled sample fallback before Phase 5 DB connection).
2. **Enquiries**: React Hook Form + Zod client validation -> `POST /api/enquiries` -> server Zod validation + honeypot/rate-limit -> Supabase `enquiries` insert (server-side client).
3. **Admin**: Supabase Auth session cookie verified in `src/lib/auth.ts` + server-side role check (`admin`) before any read/write on protected tables.

## PWA Architecture
- `app/manifest.ts` serves Web App Manifest (`EVOTRIX`, standalone, `#101426` theme).
- `public/sw.js` caches only public static assets and serves `/offline` when offline; `/admin` and `/api/*` are strictly network-only.
