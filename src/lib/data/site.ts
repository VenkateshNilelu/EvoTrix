export interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  route: string;
  problemsSolved: string[];
  capabilities: string[];
  approach: string[];
  sampleSlug?: string;
}

export interface PortfolioItem {
  slug: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  isSample: boolean;
  sampleNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: 'EVOTRIX',
  tagline: "Building What's Next.",
  domain: 'https://evotrix.co',
  email: 'hello@evotrix.co',
  location: 'India (Remote-first global delivery)',
  navLinks: [
    { href: '/services', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/process', label: 'Process' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
};

export const CORE_SERVICES: ServiceItem[] = [
  {
    slug: 'web-development',
    title: 'Website & Custom Web App Development',
    summary:
      'High-speed marketing sites, portals, and full-stack web applications engineered with Next.js, TypeScript, and PostgreSQL.',
    route: '/services/web-development',
    problemsSolved: [
      'Slow, template-heavy websites that fail Core Web Vitals and lose search visibility.',
      'Disconnected spreadsheets or manual portals that slow down internal operations.',
      'Unmaintainable legacy frontends without type safety or automated tests.',
    ],
    capabilities: [
      'Next.js App Router SSR/SSG & SEO architecture',
      'Custom dashboards, portals & role-based access control',
      'REST/Server Action APIs with Zod validation',
      'Progressive Web App (PWA) offline support',
    ],
    approach: [
      'Architecture & schema design before writing UI code',
      'Mobile-first component engineering from 320px upward',
      'Automated Vitest & Playwright verification before release',
    ],
    sampleSlug: 'vijayarts-digital-showcase',
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    summary:
      'Conversion-focused online storefronts with fast product discovery, clean checkout flows, and reliable inventory integration.',
    route: '/services/ecommerce-development',
    problemsSolved: [
      'High mobile cart abandonment caused by cluttered, slow checkout flows.',
      'Catalogs that are painful for non-technical teams to update.',
      'Fragile payment and order-status handoffs.',
    ],
    capabilities: [
      'Custom storefronts & headless commerce architectures',
      'Structured product filtering, variants & media optimization',
      'Payment gateway & order notification webhooks',
      'Admin order & catalog management workflows',
    ],
    approach: [
      'Streamline product-to-checkout to minimum required steps',
      'Optimize product imagery and Core Web Vitals on mobile networks',
      'Verify payment, stock, and error states end-to-end',
    ],
    sampleSlug: 'artisan-commerce-blueprint',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    summary:
      'Editorial, accessible interfaces, design systems, and interactive prototypes built for clarity across mobile and desktop.',
    route: '/services/ui-ux-design',
    problemsSolved: [
      'Confusing user journeys where visitors cannot find pricing, services, or next steps.',
      'Inconsistent UI patterns across pages and breakpoints.',
      'Low accessibility contrast and cramped mobile touch targets.',
    ],
    capabilities: [
      'Information architecture & user-flow wireframing',
      'Accessible WCAG AA color & typography systems',
      'Reusable component libraries aligned with Tailwind CSS',
      'Interactive prototypes & usability reviews',
    ],
    approach: [
      'Start from user intent and conversion goals rather than visual fluff',
      'Design mobile viewports (320px–375px) alongside desktop',
      'Validate contrast, hierarchy, and keyboard navigation early',
    ],
    sampleSlug: 'vijayarts-digital-showcase',
  },
  {
    slug: 'branding-and-graphic-design',
    title: 'Branding & Graphic Design',
    summary:
      'Geometric brand marks, scalable SVG systems, color/type guidelines, and crisp digital collateral.',
    route: '/services/branding-and-graphic-design',
    problemsSolved: [
      'Generic stock logos that blur at favicon or mobile app icon sizes.',
      'Inconsistent visual identity across web, social, and pitch decks.',
      'Lack of clean vector sources for dark and light surfaces.',
    ],
    capabilities: [
      'Geometric logo systems & monograms',
      'Dark, light, and monochrome SVG/PNG asset kits',
      'Brand guidelines covering clearspace, type, and color tokens',
      'Social, OG, and launch graphics',
    ],
    approach: [
      'Explore multiple distinct geometric concepts before refining',
      'Test legibility from 16px favicons up to hero banners',
      'Deliver documented, ready-to-ship SVG and PNG packages',
    ],
    sampleSlug: 'vijayarts-digital-showcase',
  },
  {
    slug: 'digital-solutions',
    title: 'Digital Business Solutions',
    summary:
      'Tailored software systems, client portals, and data-backed tools designed around how your business actually operates.',
    route: '/services/digital-solutions',
    problemsSolved: [
      'Critical customer or enquiry data scattered across chats and spreadsheets.',
      'Off-the-shelf SaaS tools that force awkward workarounds.',
      'Lack of role-based visibility for teams and managers.',
    ],
    capabilities: [
      'Lead capture, CRM-lite & enquiry management systems',
      'Role-based admin dashboards with PostgreSQL RLS',
      'Secure document, catalog, and content workflows',
      'Third-party API & webhook integrations',
    ],
    approach: [
      'Map core operational bottlenecks before proposing software',
      'Enforce row-level security and server-side validation from day one',
      'Ship in small, verifiable milestones',
    ],
    sampleSlug: 'service-ops-portal-sample',
  },
  {
    slug: 'automation',
    title: 'Workflow Automation & Support',
    summary:
      'Reliable API automations, lead routing, notifications, and ongoing website maintenance & security updates.',
    route: '/services/automation',
    problemsSolved: [
      'Repetitive manual data entry between forms, email, and internal trackers.',
      'Missed customer enquiries due to slow manual follow-ups.',
      'Websites left unpatched with outdated dependencies or broken forms.',
    ],
    capabilities: [
      'Automated enquiry routing & webhook pipelines',
      'Scheduled reports, backups & health monitoring',
      'Dependency, security & uptime maintenance',
      'Performance & Core Web Vitals tuning',
    ],
    approach: [
      'Automate deterministic, high-friction workflows first',
      'Include idempotency, retries, and failure logging',
      'Monitor production health continuously',
    ],
    sampleSlug: 'service-ops-portal-sample',
  },
];

export const ALL_EIGHT_SERVICES = [
  { title: 'Website Development', href: '/services/web-development', tag: 'Core' },
  { title: 'E-commerce Development', href: '/services/ecommerce-development', tag: 'Commerce' },
  { title: 'Custom Web Applications', href: '/services/web-development', tag: 'Full-Stack' },
  { title: 'UI/UX Design', href: '/services/ui-ux-design', tag: 'Design' },
  { title: 'Branding & Graphic Design', href: '/services/branding-and-graphic-design', tag: 'Identity' },
  { title: 'Digital Business Solutions', href: '/services/digital-solutions', tag: 'Systems' },
  { title: 'Workflow Automation', href: '/services/automation', tag: 'Automation' },
  { title: 'Website Maintenance & Support', href: '/services/automation', tag: 'Care' },
];

export const SAMPLE_PORTFOLIO: PortfolioItem[] = [
  {
    slug: 'vijayarts-digital-showcase',
    title: 'VijayArts — Creative & Brand Showcase',
    category: 'Branding & Web Development',
    summary:
      'Sample client case study demonstrating a modern visual portfolio, fast image delivery, and structured enquiry flow.',
    challenge:
      'Present visual artwork and creative services cleanly on mobile without heavy page loads or cluttered navigation.',
    solution:
      'Designed a restrained editorial grid, optimized responsive media, and added a direct project-brief intake flow.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    isSample: true,
    sampleNote:
      'Sample Client Case Study — VijayArts is presented here strictly as a clearly labelled demonstration project, not an owned EVOTRIX product.',
  },
  {
    slug: 'artisan-commerce-blueprint',
    title: 'Artisan Storefront Blueprint',
    category: 'E-commerce Development',
    summary:
      'Sample e-commerce architecture featuring mobile-first product discovery, variant selection, and streamlined checkout.',
    challenge:
      'Eliminate mobile checkout friction while keeping catalog management simple for small teams.',
    solution:
      'Built a clean catalog layout with instant category filtering, Zod-validated checkout inputs, and structured order states.',
    stack: ['Next.js App Router', 'PostgreSQL', 'Zod', 'Tailwind CSS'],
    isSample: true,
    sampleNote: 'Sample / Demo Case Study — built to illustrate EVOTRIX e-commerce architecture.',
  },
  {
    slug: 'service-ops-portal-sample',
    title: 'Lead & Operations Portal Blueprint',
    category: 'Digital Solutions & Automation',
    summary:
      'Sample internal dashboard for capturing enquiries, triaging leads by budget and scope, and tracking status.',
    challenge:
      'Replace fragmented spreadsheets with a role-protected web portal backed by row-level security.',
    solution:
      'Implemented server-validated public enquiry intake paired with an authenticated admin triage dashboard.',
    stack: ['Supabase RLS', 'Next.js', 'React Hook Form', 'Playwright'],
    isSample: true,
    sampleNote: 'Sample / Demo Case Study — built to illustrate EVOTRIX digital business solutions.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    description:
      'We clarify business goals, user journeys, technical constraints, and delivery milestones before writing code.',
  },
  {
    step: '02',
    title: 'Brand & UI/UX Design',
    description:
      'Mobile-first wireframes, accessible color/type tokens, and clear visual hierarchy reviewed with you.',
  },
  {
    step: '03',
    title: 'Full-Stack Engineering',
    description:
      'Clean TypeScript, Next.js App Router, Zod validation, and row-level-secured PostgreSQL built in small increments.',
  },
  {
    step: '04',
    title: 'QA, Security & Performance',
    description:
      'Automated unit/E2E tests, 320px–1440px viewport checks, accessibility review, and production build verification.',
  },
  {
    step: '05',
    title: 'Launch & Ongoing Evolution',
    description:
      'Preview verification, controlled production release, documentation handover, and optional maintenance.',
  },
];

export const WHY_EVOTRIX = [
  {
    title: 'Architecture-First Delivery',
    description: 'Every project starts with clear data models, security boundaries, and documented scope.',
  },
  {
    title: 'Security by Default',
    description: 'Server-side Zod validation, Row Level Security, and zero secret exposure in client bundles.',
  },
  {
    title: 'Mobile-First & Fast',
    description: 'Engineered from 320px upward with clean typography, >=44px tap targets, and minimal JS.',
  },
  {
    title: 'Honest, Transparent Process',
    description: 'No inflated claims or hidden lock-in—clean code, real tests, and clear milestones.',
  },
];

export const TECH_STACK_GROUPS = [
  { label: 'Frontend', items: ['Next.js App Router', 'React', 'TypeScript', 'Tailwind CSS'] },
  { label: 'Backend & Validation', items: ['Route Handlers', 'Server Actions', 'Zod', 'React Hook Form'] },
  { label: 'Database & Auth', items: ['Supabase PostgreSQL', 'Row Level Security', 'Supabase Auth'] },
  { label: 'Quality & Cloud', items: ['Vitest', 'Playwright', 'PWA', 'Vercel'] },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What types of projects does EVOTRIX take on?',
    answer:
      'We build company websites, e-commerce storefronts, custom web applications, UI/UX design systems, brand identities, and workflow automations.',
  },
  {
    question: 'How do we start a project and get a quotation?',
    answer:
      'Submit your project type, estimated budget range, and goals via our Get a Quote page. We review every brief and respond via your preferred contact method.',
  },
  {
    question: 'Do you build mobile-friendly and installable web apps?',
    answer:
      'Yes. Every site is engineered mobile-first from 320px upward and can include Progressive Web App (PWA) support for installability and offline static fallbacks.',
  },
  {
    question: 'How do you handle security and data privacy?',
    answer:
      'We validate all inputs server-side, protect private data with PostgreSQL Row Level Security (RLS), rate-limit public forms, and never expose service keys to the browser.',
  },
];
