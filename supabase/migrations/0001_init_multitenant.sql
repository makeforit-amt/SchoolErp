-- ============================================================================
-- AVT NOVA School ERP — Multi-tenant foundation
-- Apply in Lovable Cloud (Supabase). Single database, shared schema,
-- row-level isolation on tenant_id. See docs/PRODUCT-ROADMAP.md §2–3.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type board_code    as enum ('State Board', 'CBSE', 'ICSE', 'Matriculation');
create type app_role      as enum (
  'super_admin', 'principal', 'teacher', 'student',
  'parent', 'accountant', 'admission'
);
create type student_status as enum ('Active', 'Inactive', 'TC Issued');

-- ---------------------------------------------------------------------------
-- tenants  (one row per school/branch — the white-label + billing unit)
-- ---------------------------------------------------------------------------
create table tenants (
  id               uuid primary key default gen_random_uuid(),
  slug             text unique not null,             -- stmarys -> stmarys.avtnova.in
  custom_domain    text unique,                      -- erp.stmarys.edu.in
  name             text not null,
  short_name       text not null,
  motto            text,
  affiliation      text,
  board            board_code not null default 'State Board',
  academic_year    text not null,
  admission_status text,
  udise_code       text,
  emis_school_code text,

  -- branding (drives dynamic name/logo/favicon/theme)
  primary_color    text not null default 'oklch(0.42 0.14 262)',
  logo_url         text,
  favicon_url      text default '/favicon.ico',

  -- contact
  phone            text,
  alt_phone        text,
  email            text,
  admissions_email text,
  working_hours    text,
  address          jsonb,   -- { line1, city, state, pincode, country }
  social           jsonb,   -- { facebook, instagram, youtube, linkedin }
  map_embed        text,
  stats            jsonb,   -- { yearsOfExcellence, students, faculty, ... }

  -- billing / lifecycle
  plan             text not null default 'starter',  -- starter | pro | enterprise
  status           text not null default 'active',   -- active | trial | suspended
  valid_till       date,
  language_default text not null default 'en',        -- en | ta

  created_at       timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- profiles  (mirrors auth.users; carries tenant + role for RLS)
-- ---------------------------------------------------------------------------
create table profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  tenant_id  uuid not null references tenants(id) on delete cascade,
  role       app_role not null,
  full_name  text,
  email      text,
  phone      text,
  is_active  boolean not null default true,
  created_at timestamptz not null default now()
);
create index profiles_tenant_idx on profiles(tenant_id);

-- Helper: the caller's tenant, read from their profile (used by every policy).
create or replace function current_tenant_id()
returns uuid
language sql stable security definer set search_path = public
as $$ select tenant_id from profiles where id = auth.uid() $$;

create or replace function current_role_is(target app_role)
returns boolean
language sql stable security definer set search_path = public
as $$ select exists(select 1 from profiles where id = auth.uid() and role = target) $$;

-- ---------------------------------------------------------------------------
-- students  (SIS core — mirrors src/lib/mock-data Student + TN fields)
-- ---------------------------------------------------------------------------
create table students (
  id            uuid primary key default gen_random_uuid(),
  tenant_id     uuid not null references tenants(id) on delete cascade,
  admission_no  text not null,
  roll_no       text,
  emis_number   text,                       -- TN EMIS student id
  name          text not null,
  gender        text,
  class_name    text not null,
  section       text not null,
  dob           date,
  guardian_name text,
  phone         text,
  email         text,
  address       text,
  blood_group   text,
  community     text,                        -- BC / MBC / SC / ST / OC
  scholarship   text,
  admission_date date,
  status        student_status not null default 'Active',
  transport     boolean not null default false,
  fee_status    text not null default 'Due', -- Paid | Partial | Due
  created_at    timestamptz not null default now(),
  unique (tenant_id, admission_no),
  unique (tenant_id, class_name, section, roll_no)
);
create index students_tenant_idx on students(tenant_id);

-- ---------------------------------------------------------------------------
-- Row-Level Security — one school can never read another's rows
-- ---------------------------------------------------------------------------
alter table tenants  enable row level security;
alter table profiles enable row level security;
alter table students enable row level security;

-- tenants: a user sees only their own tenant row.
create policy tenant_self_read on tenants
  for select using (id = current_tenant_id());

-- profiles: users see profiles within their tenant.
create policy profiles_same_tenant on profiles
  for select using (tenant_id = current_tenant_id());
create policy profiles_self_update on profiles
  for update using (id = auth.uid());

-- students: full access scoped to the caller's tenant.
create policy students_tenant_rw on students
  for all
  using      (tenant_id = current_tenant_id())
  with check (tenant_id = current_tenant_id());

-- NOTE: super_admin cross-tenant access is granted via the service role
-- (server-side) or a dedicated bypass policy — never from the browser client.

-- ---------------------------------------------------------------------------
-- Auto-provision a profile when a new auth user is created.
-- tenant_id + role are passed in auth metadata at sign-up / invite time.
-- ---------------------------------------------------------------------------
create or replace function handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into profiles (id, tenant_id, role, full_name, email)
  values (
    new.id,
    (new.raw_user_meta_data ->> 'tenant_id')::uuid,
    coalesce((new.raw_user_meta_data ->> 'role')::app_role, 'student'),
    new.raw_user_meta_data ->> 'full_name',
    new.email
  );
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
