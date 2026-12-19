# EVOTRIX — Wireframes & Component Inventory

## 1. Main Navigation & Footer
- **Header (`SiteHeader`)**: Sticky `h-16`, EVOTRIX horizontal logo, desktop links (`Services`, `Portfolio`, `Process`, `About`, `Contact`), primary CTA (`Start a Project` -> `/get-a-quote`), mobile `>=44px` menu drawer (`Sheet`).
- **Footer (`SiteFooter`)**: 4-column responsive grid (Brand + Tagline, Services links, Company links, Contact & Legal), bottom bar with copyright and Privacy/Terms links.

## 2. Homepage Wireframe (Desktop `1440px` & Mobile `320px+`)
1. **Hero**: Midnight Navy `#101426` or crisp light editorial hero with geometric accent, `<h1>` positioning *"Building What's Next."*, CTAs (`Start a Project`, `Explore Our Work`).
2. **Technology & Engineering Trust**: Real stack badges (Next.js, TypeScript, Supabase, Tailwind, Vercel) — zero fabricated client logos.
3. **Services Overview**: 8-service grid linking to `/services` and the 6 dedicated service pages.
4. **Selected Work**: Sample-labelled case studies (including *VijayArts* clearly marked `Sample Case Study`).
5. **Why EVOTRIX**: 4 concrete engineering pillars (Architecture-First, Security by Default, Mobile-First Performance, Transparent Delivery).
6. **Process**: 5-step horizontal/vertical timeline (Discovery -> Design -> Engineering -> QA -> Launch).
7. **Tech Stack**: Grouped frontend, backend, database, and QA/deployment capabilities.
8. **Enquiry CTA**: Direct conversion band -> `/get-a-quote` and `/contact`.
9. **FAQ**: Expandable `Accordion` of common agency questions.

## 3. Component Inventory
- `ui/`: `Button`, `Card`, `Badge`, `Input`, `Textarea`, `Select`, `Accordion`, `Sheet`, `Label`
- `layout/`: `SiteHeader`, `SiteFooter`, `BrandLogo`, `Section`
- `forms/`: `EnquiryForm` (shared by `/contact` and `/get-a-quote`, Zod + RHF)
- `sections/`: `Hero`, `ServicesGrid`, `PortfolioGrid`, `ProcessSteps`, `FaqSection`, `CtaBand`
