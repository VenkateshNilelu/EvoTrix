# EVOTRIX — Testing & QA Plan

## Test Layers
1. **Static Checks**: `npx.cmd tsc --noEmit`, `npm.cmd run lint`.
2. **Unit & Component (Vitest + RTL)**: Zod schemas, utility functions, form validation & error states.
3. **E2E & Responsive (Playwright)**:
   - Public routes render without console/page errors or broken links.
   - Viewports: `320x568`, `375x812`, `768x1024`, `1024x768`, `1440x900` (zero horizontal overflow).
   - Enquiry submission flow & admin auth guard (`/admin` redirects unauthenticated users).
4. **Accessibility & Performance**: Keyboard navigation, contrast, form labels, Lighthouse/Core Web Vitals measurement on local production build (`npm.cmd run build && npm.cmd run start`).
