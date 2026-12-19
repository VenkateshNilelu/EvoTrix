-- EVOTRIX Digital Design Store Migration (Products, Formats, Offers, Orders, Custom Requests, Storage)

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null check (category in ('Logos', 'Flexes & Banners', '3D Designs', 'Social Media', 'Print & Packaging')),
  description text not null,
  preview_urls text[] not null default '{}',
  is_sample boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_formats (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  format text not null check (format in ('PNG', 'JPG', 'CDR', 'AI', 'EPS', 'SVG', 'BUNDLE')),
  price_inr numeric(10, 2) not null check (price_inr > 0),
  storage_path text not null,
  file_name text not null,
  created_at timestamptz not null default now(),
  unique (product_id, format)
);

create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  discount_percent int not null check (discount_percent between 1 and 90),
  active boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.custom_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  customer_email text not null,
  product_id uuid not null references public.products (id) on delete cascade,
  requested_format text not null check (requested_format in ('PNG', 'JPG', 'CDR', 'AI', 'EPS', 'SVG', 'BUNDLE')),
  brand_name text not null,
  notes text not null,
  reference_url text,
  status text not null default 'pending_review'
    check (status in ('pending_review', 'payment_requested', 'paid', 'completed', 'rejected')),
  quoted_amount numeric(10, 2),
  deliverable_path text,
  deliverable_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  customer_email text not null,
  product_id uuid not null references public.products (id) on delete restrict,
  format text not null check (format in ('PNG', 'JPG', 'CDR', 'AI', 'EPS', 'SVG', 'BUNDLE')),
  custom_request_id uuid references public.custom_requests (id) on delete set null,
  offer_code text,
  base_amount numeric(10, 2) not null check (base_amount > 0),
  payable_amount numeric(10, 2) not null check (payable_amount > 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'expired', 'failed')),
  utr text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Micro-paise anti-collision: no two pending orders can share the exact same payable_amount
create unique index if not exists idx_orders_pending_payable_unique
  on public.orders (payable_amount)
  where status = 'pending';

create index if not exists idx_orders_user_created on public.orders (user_id, created_at desc);
create index if not exists idx_custom_requests_user on public.custom_requests (user_id, created_at desc);
create index if not exists idx_products_category_pub on public.products (published, category);

-- Triggers
create trigger trg_products_updated before update on public.products for each row execute function public.set_updated_at();
create trigger trg_custom_requests_updated before update on public.custom_requests for each row execute function public.set_updated_at();
create trigger trg_orders_updated before update on public.orders for each row execute function public.set_updated_at();

-- Enable RLS
alter table public.products enable row level security;
alter table public.product_formats enable row level security;
alter table public.offers enable row level security;
alter table public.custom_requests enable row level security;
alter table public.orders enable row level security;

-- Public & Customer RLS Policies
create policy "Public read published products" on public.products
  for select using (published = true or public.is_admin());
create policy "Admins manage products" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

-- Note: storage_path is only ever read server-side by service role for paid downloads;
-- public can view formats & prices for published products.
create policy "Public read product formats" on public.product_formats
  for select using (
    exists (select 1 from public.products p where p.id = product_id and p.published = true)
    or public.is_admin()
  );
create policy "Admins manage product formats" on public.product_formats
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read active offers" on public.offers
  for select using (active = true or public.is_admin());
create policy "Admins manage offers" on public.offers
  for all using (public.is_admin()) with check (public.is_admin());

-- Customers can read/create their own custom requests; only admins can update status/quote/deliverable
create policy "Users read own custom requests" on public.custom_requests
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Users create own custom requests" on public.custom_requests
  for insert with check (auth.uid() = user_id);
create policy "Admins manage custom requests" on public.custom_requests
  for all using (public.is_admin()) with check (public.is_admin());

-- Customers can ONLY read their own orders; NO client insert/update to prevent payment bypass!
create policy "Users read own orders" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Admins manage orders" on public.orders
  for all using (public.is_admin()) with check (public.is_admin());

-- Storage Buckets
insert into storage.buckets (id, name, public)
values ('product-previews', 'product-previews', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('design-files', 'design-files', false)
on conflict (id) do nothing;

-- Storage RLS: public read for previews, admin-only upload; design-files is strictly private (admin write only, downloads via server signed URL)
create policy "Public read product previews" on storage.objects
  for select using (bucket_id = 'product-previews');
create policy "Admins write product previews" on storage.objects
  for all using (bucket_id = 'product-previews' and public.is_admin())
  with check (bucket_id = 'product-previews' and public.is_admin());

create policy "Admins manage private design files" on storage.objects
  for all using (bucket_id = 'design-files' and public.is_admin())
  with check (bucket_id = 'design-files' and public.is_admin());
