# EVOTRIX — Deployment Guide

## Environments
- **Local**: `.env.local` (never committed), run via `npm.cmd run dev`.
- **Preview**: Automatic Vercel preview deployments from `develop` / `feature/*` branches.
- **Production**: `main` branch on `https://evotrix.co` — **only after Phase 8 QA passes and owner explicitly approves**.

## Workflow
1. Push branch to `https://github.com/VenkateshNilelu/EvoTrix`.
2. Verify Vercel build and preview URL.
3. Configure Production & Preview env vars in Vercel (`.env.example` keys).
4. Promote to production / attach custom domain only with owner sign-off.
