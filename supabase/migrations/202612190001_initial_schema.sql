-- EVOTRIX Initial Schema & Row Level Security
create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  problems_solved jsonb not null default '[]'::jsonb,
  capabilities jsonb not null default '[]'::jsonb,
  approach jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  summary text not null,
  challenge text not null,
  solution text not null,
  stack text[] not null default '{}',
  is_sample boolean not null default true,
  sample_note text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  company text not null,
  project_type text not null,
  budget_range text not null,
  description text not null,
  preferred_contact text not null check (preferred_contact in ('Email', 'Phone', 'WhatsApp')),
  reference_url text,
  status text not null default 'new' check (status in ('new', 'in_review', 'replied', 'archived')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text not null,
  quote text not null,
  is_sample boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key,
  value text not null,
  is_public boolean not null default true,
  updated_at timestamptz not null default now()
);

-- Indexes
create index idx_enquiries_status_created on public.enquiries (status, created_at desc);
create index idx_portfolio_published on public.portfolio_projects (published, created_at desc);
create index idx_services_sort on public.services (published, sort_order asc);
create index idx_faqs_sort on public.faqs (published, sort_order asc);

-- Updated_at triggers
create trigger trg_profiles_updated before update on public.profiles for each row execute function public.set_updated_at();
create trigger trg_services_updated before update on public.services for each row execute function public.set_updated_at();
create trigger trg_portfolio_updated before update on public.portfolio_projects for each row execute function public.set_updated_at();
create trigger trg_enquiries_updated before update on public.enquiries for each row execute function public.set_updated_at();
create trigger trg_testimonials_updated before update on public.testimonials for each row execute function public.set_updated_at();
create trigger trg_faqs_updated before update on public.faqs for each row execute function public.set_updated_at();
create trigger trg_site_settings_updated before update on public.site_settings for each row execute function public.set_updated_at();

-- Enable RLS on every table
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.enquiries enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.site_settings enable row level security;

-- Policies
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users can read own role" on public.user_roles
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Admins manage roles" on public.user_roles
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read published services" on public.services
  for select using (published = true or public.is_admin());
create policy "Admins manage services" on public.services
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read published portfolio" on public.portfolio_projects
  for select using (published = true or public.is_admin());
create policy "Admins manage portfolio" on public.portfolio_projects
  for all using (public.is_admin()) with check (public.is_admin());

-- Enquiries: NO public read/write (public inserts go through server-validated /api/enquiries)
create policy "Admins read enquiries" on public.enquiries
  for select using (public.is_admin());
create policy "Admins update enquiries" on public.enquiries
  for update using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete enquiries" on public.enquiries
  for delete using (public.is_admin());

create policy "Public read published testimonials" on public.testimonials
  for select using (published = true or public.is_admin());
create policy "Admins manage testimonials" on public.testimonials
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read published faqs" on public.faqs
  for select using (published = true or public.is_admin());
create policy "Admins manage faqs" on public.faqs
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read public site settings" on public.site_settings
  for select using (is_public = true or public.is_admin());
create policy "Admins manage site settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());
