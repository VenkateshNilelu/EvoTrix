---
name: deployment
description: GitHub integration, Vercel preview deployments, env var hygiene, and production promotion.
---
# Deployment
- Never commit `.env*` or secrets; keep `.env.example` updated.
- Deploy preview builds first and verify `/`, `/api/health`, and `/admin` auth guard.
- Promote to production or change DNS (`evotrix.co`) only with explicit owner approval.
