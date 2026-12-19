---
name: performance-audit
description: Core Web Vitals, bundle size, image optimization, and safe PWA caching verification.
---
# Performance Audit
- Use `next/image` with explicit dimensions, `next/font` for web fonts, and dynamic imports for heavy client widgets.
- Measure actual production build (`npm.cmd run build && npm.cmd run start`); never claim unmeasured scores.
- Keep service worker caching strictly to public/static assets.
