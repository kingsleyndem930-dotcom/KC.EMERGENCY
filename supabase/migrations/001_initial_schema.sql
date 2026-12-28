-- KC Emergency — Initial Supabase PostgreSQL Schema
-- Run this migration in your Supabase SQL editor when ready to connect live data.

create extension if not exists "pgcrypto";

create table if not exists public.agency_categories (
  id text primary key,
  label text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.agencies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  agency_type text not null,
  description text,
  address text not null,
  state text not null default 'Akwa Ibom',
  lga text not null,
  service_areas text[] not null default '{}',
  latitude double precision,
  longitude double precision,
  main_phone text,
  email text,
  website text,
  operating_hours text,
  verification_status text not null default 'unverified'
    check (verification_status in ('verified', 'unverified', 'outdated', 'suspended', 'sample')),
  verification_source text,
  last_verified_at timestamptz,
  next_review_due timestamptz,
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.agency_category_map (
  agency_id uuid not null references public.agencies(id) on delete cascade,
  category_id text not null references public.agency_categories(id) on delete cascade,
  primary key (agency_id, category_id)
);

create table if not exists public.correction_reports (
  id uuid primary key default gen_random_uuid(),
  agency_id uuid references public.agencies(id) on delete set null,
  message text not null,
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  action text not null,
  target_table text not null,
  target_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.agency_categories enable row level security;
alter table public.agencies enable row level security;
alter table public.agency_category_map enable row level security;
alter table public.correction_reports enable row level security;
alter table public.audit_logs enable row level security;

-- Public read access ONLY for non-suspended agencies and categories
create policy "Public can read categories"
  on public.agency_categories for select using (true);

create policy "Public can read active agencies"
  on public.agencies for select
  using (verification_status <> 'suspended');

create policy "Public can read agency category map"
  on public.agency_category_map for select using (true);

-- Anyone may submit a correction report (no read access for public)
create policy "Public can submit corrections"
  on public.correction_reports for insert with check (true);
