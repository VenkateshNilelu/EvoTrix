-- Sample digital design products & formats for EVOTRIX Store
-- Note: Upload matching files to the private 'design-files' bucket (or replace via /admin).
insert into public.products (id, slug, title, category, description, preview_urls, is_sample, published)
values
  (
    '00000000-0000-4000-8000-000000000101',
    'vijayarts-geometric-crest-logo',
    'VijayArts Geometric Crest Logo (Sample)',
    'Logos',
    'Clean geometric emblem suited for studios, agencies, and print signage. Available in raster, vector, and full ZIP archive.',
    array['/brand/evotrix-icon.svg'],
    true,
    true
  ),
  (
    '00000000-0000-4000-8000-000000000102',
    'grand-opening-flex-banner-pack',
    'Grand Opening Flex & Hoarding Template (Sample)',
    'Flexes & Banners',
    'Print-ready CMYK flex banner layout (10x6 ft scalable) with editable CorelDRAW and Illustrator layers.',
    array['/brand/evotrix-horizontal-dark.svg'],
    true,
    true
  ),
  (
    '00000000-0000-4000-8000-000000000103',
    'isometric-3d-tech-cube-pack',
    'Isometric 3D Prism Brand Visual (Sample)',
    '3D Designs',
    '3D geometric brand visual pack for hero sections, app icons, and packaging mockups.',
    array['/brand/evotrix-icon.svg'],
    true,
    true
  )
on conflict (slug) do nothing;

insert into public.product_formats (product_id, format, price_inr, storage_path, file_name)
values
  ('00000000-0000-4000-8000-000000000101', 'PNG', 199, 'samples/vijayarts-crest.png', 'vijayarts-crest.png'),
  ('00000000-0000-4000-8000-000000000101', 'JPG', 149, 'samples/vijayarts-crest.jpg', 'vijayarts-crest.jpg'),
  ('00000000-0000-4000-8000-000000000101', 'SVG', 399, 'samples/vijayarts-crest.svg', 'vijayarts-crest.svg'),
  ('00000000-0000-4000-8000-000000000101', 'CDR', 499, 'samples/vijayarts-crest.cdr', 'vijayarts-crest.cdr'),
  ('00000000-0000-4000-8000-000000000101', 'AI', 499, 'samples/vijayarts-crest.ai', 'vijayarts-crest.ai'),
  ('00000000-0000-4000-8000-000000000101', 'EPS', 449, 'samples/vijayarts-crest.eps', 'vijayarts-crest.eps'),
  ('00000000-0000-4000-8000-000000000101', 'ZIP', 799, 'samples/vijayarts-crest-all.zip', 'vijayarts-crest-all.zip'),
  ('00000000-0000-4000-8000-000000000102', 'JPG', 199, 'samples/grand-opening-flex.jpg', 'grand-opening-flex.jpg'),
  ('00000000-0000-4000-8000-000000000102', 'CDR', 599, 'samples/grand-opening-flex.cdr', 'grand-opening-flex.cdr'),
  ('00000000-0000-4000-8000-000000000102', 'AI', 599, 'samples/grand-opening-flex.ai', 'grand-opening-flex.ai'),
  ('00000000-0000-4000-8000-000000000102', 'EPS', 549, 'samples/grand-opening-flex.eps', 'grand-opening-flex.eps'),
  ('00000000-0000-4000-8000-000000000102', 'ZIP', 899, 'samples/grand-opening-flex-all.zip', 'grand-opening-flex-all.zip'),
  ('00000000-0000-4000-8000-000000000103', 'PNG', 299, 'samples/isometric-3d-cube.png', 'isometric-3d-cube.png'),
  ('00000000-0000-4000-8000-000000000103', 'SVG', 499, 'samples/isometric-3d-cube.svg', 'isometric-3d-cube.svg'),
  ('00000000-0000-4000-8000-000000000103', 'AI', 699, 'samples/isometric-3d-cube.ai', 'isometric-3d-cube.ai'),
  ('00000000-0000-4000-8000-000000000103', 'ZIP', 899, 'samples/isometric-3d-all.zip', 'isometric-3d-all.zip')
on conflict (product_id, format) do nothing;
