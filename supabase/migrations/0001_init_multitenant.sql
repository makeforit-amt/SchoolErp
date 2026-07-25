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

-- profiles: a user may edit their OWN profile, but must not be able to change
-- their role or move themselves to another tenant.
--
-- `using` only decides WHICH ROWS may be targeted; without a `with check` the
-- post-update row is unconstrained, so any student could run
--     update profiles set role = 'super_admin' where id = auth.uid();
-- or repoint tenant_id at another school and read all of its data.
-- The `with check` below pins both columns to their current values, so role and
-- tenant changes can only happen server-side via the service role.
create policy profiles_self_update on profiles
  for update
  using (id = auth.uid())
  with check (
    id = auth.uid()
    and role = (select p.role from profiles p where p.id = auth.uid())
    and tenant_id = (select p.tenant_id from profiles p where p.id = auth.uid())
  );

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
-- SECURITY: `raw_user_meta_data` is whatever the CLIENT passed to
-- supabase.auth.signUp({ options: { data } }). It is attacker-controlled, so it
-- must never be trusted for `role`. Previously this function read `role`
-- straight out of that metadata, letting anyone self-register as super_admin in
-- any tenant they named.
--
-- Rules enforced below:
--   * role  — ALWAYS 'student' on self-service signup. Privileged roles are
--             assigned server-side (service role) after the profile exists.
--   * tenant_id — must reference a real, active tenant, or signup is rejected
--             with a clear error rather than a NOT NULL constraint violation.
create or replace function handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  meta_tenant text := new.raw_user_meta_data ->> 'tenant_id';
  resolved_tenant uuid;
begin
  if meta_tenant is null or meta_tenant = '' then
    raise exception 'signup requires a tenant_id in user metadata';
  end if;

  begin
    resolved_tenant := meta_tenant::uuid;
  exception when invalid_text_representation then
    raise exception 'signup tenant_id is not a valid uuid: %', meta_tenant;
  end;

  if not exists (
    select 1 from tenants t where t.id = resolved_tenant and t.status = 'active'
  ) then
    raise exception 'signup tenant_id does not match an active tenant: %', resolved_tenant;
  end if;

  insert into profiles (id, tenant_id, role, full_name, email)
  values (
    new.id,
    resolved_tenant,
    -- Never read role from client metadata. Elevate server-side instead.
    'student',
    new.raw_user_meta_data ->> 'full_name',
    new.email
  );
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
