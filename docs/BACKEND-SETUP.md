# Backend Setup — Lovable Cloud (Supabase)

Everything the frontend needs is already scaffolded and typed. This is the checklist
to go from local mock → live multi-tenant backend. Nothing here breaks the running
app; `demo-auth` keeps working until you flip auth over.

## 1. Provision (in Lovable, not from code)
- Enable **Lovable Cloud** on the project (Supabase under the hood).
- Grab `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Lovable injects these).

## 2. Apply the schema
- Run [`supabase/migrations/0001_init_multitenant.sql`](../supabase/migrations/0001_init_multitenant.sql)
  in the SQL editor. It creates `tenants`, `profiles`, `students` with:
  - **Row-Level Security** scoping every query to the caller's `tenant_id`
    (one school physically cannot read another's rows from the browser).
  - An `on_auth_user_created` trigger that auto-creates a `profiles` row with
    the user's `tenant_id` + `role` from sign-up metadata.

## 3. Activate the client
- `bun add @supabase/supabase-js`
- Rename [`src/lib/supabase.ts.example`](../src/lib/supabase.ts.example) → `supabase.ts`.

## 4. Swap the seams (already isolated for you)
| Concern | Today (mock) | Flip to |
|---|---|---|
| Tenant resolution | `resolveTenant()` in `src/config/tenants.ts` (static registry) | `fetchTenant(slug)` from the `tenants` table |
| Provider seed | `<TenantProvider>` defaults to `DEFAULT_TENANT` | pass `initial={resolvedTenant}` from a root loader |
| Auth | `src/lib/demo-auth.ts` (localStorage) | `supabase.auth` + `profiles.role` |
| Data | `src/lib/erp-store.ts` repos (in-memory) | same repo interface, bodies call `supabase.from(...)` |

The repo pattern in `erp-store.ts` was built exactly for this: keep the
`studentRepo.useAll() / create() / setStatus()` surface, replace the internals with
`supabase` + React Query. UI components don't change.

## 5. Multi-tenant seeding
- Insert one `tenants` row per customer school (map the `DEFAULT_TENANT` shape).
- Invite users with `tenant_id` + `role` in their auth metadata so the trigger
  files them under the right school automatically.

## Board presets
`src/config/boards.ts` drives grading/exams/compliance off each tenant's `board`
column (`State Board` | `CBSE` | …). Report cards and exam schemes read the preset —
no per-board code forks.
