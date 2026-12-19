---
description: Prepare and verify EVOTRIX Vercel preview and owner-approved production deployment.
---
# Prepare Deployment Workflow
1. Confirm Phase 8 QA checks and `npm.cmd audit` pass with no critical issues.
2. Verify `.env.example` matches Vercel environment variables.
3. Deploy preview to Vercel and test live routes (`/`, `/api/health`, `/admin` redirect).
4. Request explicit owner approval before promoting to production or updating DNS.
