-- Add ZIP format and multi-file order support
alter table public.product_formats drop constraint if exists product_formats_format_check;
alter table public.product_formats add constraint product_formats_format_check
  check (format in ('PNG', 'JPG', 'CDR', 'AI', 'EPS', 'SVG', 'ZIP', 'BUNDLE'));

alter table public.custom_requests drop constraint if exists custom_requests_requested_format_check;
alter table public.custom_requests add constraint custom_requests_requested_format_check
  check (requested_format in ('PNG', 'JPG', 'CDR', 'AI', 'EPS', 'SVG', 'ZIP', 'BUNDLE'));

alter table public.orders drop constraint if exists orders_format_check;
alter table public.orders add constraint orders_format_check
  check (format in ('PNG', 'JPG', 'CDR', 'AI', 'EPS', 'SVG', 'ZIP', 'BUNDLE', 'MULTI'));

alter table public.orders add column if not exists formats text[] not null default '{}';
