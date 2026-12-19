-- Sample seed data for EVOTRIX (all demo records clearly marked is_sample = true)
insert into public.portfolio_projects (slug, title, category, summary, challenge, solution, stack, is_sample, sample_note, published)
values
  (
    'vijayarts-digital-showcase',
    'VijayArts — Creative & Brand Showcase',
    'Branding & Web Development',
    'Sample client case study demonstrating a modern visual portfolio, fast image delivery, and structured enquiry flow.',
    'Present visual artwork and creative services cleanly on mobile without heavy page loads.',
    'Designed a restrained editorial grid, optimized responsive media, and added a direct project-brief intake flow.',
    array['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    true,
    'Sample Client Case Study — VijayArts is presented strictly as a demonstration project, not an owned EVOTRIX product.',
    true
  ),
  (
    'artisan-commerce-blueprint',
    'Artisan Storefront Blueprint',
    'E-commerce Development',
    'Sample e-commerce architecture featuring mobile-first product discovery and streamlined checkout.',
    'Eliminate mobile checkout friction while keeping catalog management simple.',
    'Built a clean catalog layout with instant filtering and Zod-validated checkout inputs.',
    array['Next.js App Router', 'PostgreSQL', 'Zod', 'Tailwind CSS'],
    true,
    'Sample / Demo Case Study — built to illustrate EVOTRIX e-commerce architecture.',
    true
  )
on conflict (slug) do nothing;

insert into public.faqs (question, answer, sort_order, published)
values
  ('What types of projects does EVOTRIX take on?', 'We build company websites, e-commerce storefronts, custom web applications, UI/UX design systems, brand identities, and workflow automations.', 1, true),
  ('How do we start a project and get a quotation?', 'Submit your project type, estimated budget range, and goals via our Get a Quote page.', 2, true)
on conflict do nothing;

insert into public.site_settings (key, value, is_public)
values
  ('tagline', 'Building What''s Next.', true),
  ('contact_email', 'hello@evotrix.co', true),
  ('location', 'India (Remote-first global delivery)', true)
on conflict (key) do nothing;
