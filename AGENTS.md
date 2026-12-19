# EVOTRIX — Agent & Engineering Guidelines

## 1. Project Purpose
Official website and lead/content platform for **EVOTRIX** (`https://evotrix.co`), a digital solutions, design, and software development agency. Tagline: *"Building What's Next."*
No fabricated history, headcount, testimonials, awards, or stats. Sample data must be clearly labelled. *VijayArts* may appear only as a clearly labelled sample client case study.

## 2. Technology Stack
- **Frontend**: Next.js (App Router), React, TypeScript (strict), Tailwind CSS, shadcn/ui, Lucide icons.
- **Backend & Validation**: Next.js Route Handlers / Server Actions, Zod, React Hook Form.
- **Database & Auth**: Supabase PostgreSQL, versioned SQL migrations, generated TS types, Supabase Auth (email/password; Google OAuth only when credentials are supplied).
- **PWA**: `app/manifest.ts`, custom icons (`192x192`, `512x512`), safe public-only service worker, offline fallback.
- **Testing**: Vitest, React Testing Library, Playwright.
- **Deployment**: GitHub + Vercel (preview first, production only on owner approval).
- **Runtime Note (Windows)**: Use `npm.cmd` / `npx.cmd` when PowerShell execution policy blocks `npm.ps1`.

## 3. Coding Conventions (Ponytail / Senior Minimalism)
- Solve the whole task with the smallest clean diff; avoid speculative abstractions, wrappers, or unused options.
- Reuse existing components, Zod schemas, and Supabase helpers rather than duplicating logic.
- Keep functions small with shallow nesting and early returns.
- Never leave dead buttons, broken routes, or silent error swallows.

## 4. Directory Structure
```text
src/
  app/            # App Router pages, layouts, API routes, manifest.ts
  components/     # UI primitives (ui/), layout/, sections/, forms/
  lib/            # Supabase clients, validation schemas, utils, constants
  types/          # Generated & shared TypeScript types
supabase/
  migrations/     # Versioned SQL migrations + RLS policies
tests/            # Unit (vitest) and E2E (playwright) suites
public/           # Brand assets, icons, sw.js, offline.html
.agents/          # Specialized agents, skills, and workflows
```

## 5. Naming Conventions
- Files/folders: `kebab-case` (`get-a-quote/page.tsx`, `enquiry-form.tsx`).
- React components/types: `PascalCase` (`EnquiryForm`, `PortfolioProject`).
- Functions/variables: `camelCase`; DB tables/columns: `snake_case`.

## 6. Security Requirements
- Never expose `SUPABASE_SERVICE_ROLE_KEY` in client code or commit `.env*` files.
- Enable RLS on all Supabase tables; enforce server-side auth and role checks on every protected route/action.
- Validate all inputs with Zod on both client and server; rate-limit public enquiry endpoints.
- Return safe error messages; never log secrets or PII.

## 7. Responsive & UI Requirements
- Mobile-first from `320px` upward (`320`, `375`, `768`, `1024`, `1440+`).
- Zero horizontal overflow, accessible contrast, `>=44px` touch targets, semantic HTML.

## 8. Testing Requirements
- Every non-trivial logic change includes unit/integration tests (Vitest/RTL) or Playwright E2E checks.
- Verify `tsc --noEmit`, lint, tests, and `next build` before phase completion.

## 9. Git Workflow & Deployment Rules
- Branches: `main`, `develop`, `feature/*`, `fix/*`, `chore/*`.
- Commit at every phase checkpoint; never force-push or commit credentials.
- Deploy to Vercel preview first; never promote to production or change DNS without explicit owner approval.

## 10. Definition of Done
A phase is done only when requirements pass, tests/build pass, docs (`PROJECT_STATUS.md`, `TASKS.md`, `CHANGELOG.md`) are updated, changes are committed, and owner approval is requested for the next phase.
