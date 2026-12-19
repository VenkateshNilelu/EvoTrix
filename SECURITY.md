# EVOTRIX — Security Policy & Checklist

## Core Controls
1. **Key Separation**: `SUPABASE_SERVICE_ROLE_KEY` is server-only; never import or bundle it in client components.
2. **Secret Hygiene**: `.env*` is gitignored (except `.env.example`). Never commit credentials or log PII/secrets.
3. **Row Level Security (RLS)**: Enabled on all tables. Public reads only published/active content; `enquiries` is write-only for anonymous users and read/update-restricted to verified `admin` users.
4. **Server-Side AuthZ**: Every `/admin` page, Server Action, and API route verifies session + `user_roles` (`admin`) server-side. No reliance on hiding UI buttons.
5. **Input Validation & Abuse Control**: Strict Zod validation on all inputs; honeypot + rate limiting on `POST /api/enquiries`; safe generic error messages to clients.
6. **PWA Cache Safety**: Service worker never caches `/admin`, `/api/*`, or authenticated responses.
7. **Dependencies**: Run `npm.cmd audit` in QA before deployment.

## Deployment Security Checklist (Phase 9)
- [ ] All secrets configured in Vercel Environment Variables (not in repo)
- [ ] RLS verified across `anon`, `authenticated`, and `admin` roles
- [ ] Public admin registration disabled
- [ ] Rate limiting & Zod validation verified on `POST /api/enquiries`
- [ ] Security headers configured (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`)
