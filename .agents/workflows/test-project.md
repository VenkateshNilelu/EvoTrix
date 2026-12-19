---
description: Run EVOTRIX static, unit, E2E, responsive, and build verification.
---
# Test Project Workflow
1. Run `npx.cmd tsc --noEmit` and `npm.cmd run lint`.
2. Run Vitest unit/component tests.
3. Run Playwright E2E and responsive viewport checks (`320px` to `1440px`).
4. Run `npm.cmd run build` and record any defects before proceeding.
