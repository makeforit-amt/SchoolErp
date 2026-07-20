# Team Workflow — 5 Members

How a 5-person team builds this ERP in parallel without stepping on each other.
Adjust the role split to your teammates' actual skills — the **contract** and
**git rules** below matter more than who owns what.

## 1. The golden rule: work against a contract, not against each other

The repo already has the perfect frontend/backend seam — **`src/lib/erp-store.ts`**.
Every screen talks to a *repo* (`studentRepo.useAll()`, `feeRepo.collect()`, …), never
to the database directly. So:

- **You (backend)** own the **repo interfaces + TypeScript types + DB schema**.
- **Frontend** codes against those repos. Today the repos return mock data; when you
  swap the internals to Supabase, **the UI doesn't change**.

Result: frontend never waits for the backend. Agree the type + repo signature first,
then both sides build in parallel.

```
Types & repo signatures (agreed together, owned by backend)
        │
        ├──────────────► Backend fills repo internals (Supabase + RLS)
        │
        └──────────────► Frontend builds screens against the repo (mock until live)
```

## 2. Suggested role split (flex to skills)

| Member | Lane | Owns (files/folders) |
|---|---|---|
| **You — Backend & Platform** | DB, auth, integrations, data layer | `supabase/`, `src/lib/erp-store.ts`, `src/lib/supabase.ts`, `src/config/tenants.ts` (DB side), types, Razorpay/SMS/WhatsApp |
| **M2 — Frontend Lead / Design system** | Shell, reusable UI, conventions | `src/components/ui/`, `app-sidebar`, `module-hub`, `page-header`, dashboards, `tenant-context` (client side), routing rules |
| **M3 — People & Academics** | modules | `_app.students*`, `_app.teachers*`, `_app.parents*`, `_app.employees*`, `_app.attendance`, `_app.allocations*`, exams |
| **M4 — Finance & Operations** | modules | `_app.fees*`, `module/accounts`, `module/payroll`, `module/transport`, `module/library`, `module/inventory` |
| **M5 — Public site + CRM + Comms + QA** | modules + testing | `_site.*`, `module/crm`, `module/communication`, cross-module QA |

Because routing is **file-based**, each module is a separate file → merge conflicts are
rare *as long as* people stay in their folders.

## 3. Shared files = coordinate before touching

These are touched by everyone, so they conflict easily. Rule: **small PR, ping the owner.**
- `src/components/app-sidebar.tsx` (nav) — owner: M2
- `src/lib/erp-store.ts` (types + repos) — owner: You
- `src/config/tenants.ts`, `src/config/boards.ts`, `src/config/master lists` — owner: You + M2
- `src/routes/__root.tsx`, `_app.tsx` (shells) — owner: M2

## 4. Git workflow (Lovable-safe)

> ⚠️ `main` is the **Lovable-connected branch**. It syncs to the Lovable editor on
> push and **must stay working**. Never force-push / rebase / amend already-pushed
> commits (see `AGENTS.md`) — it corrupts Lovable history.

- `main` = always-green, deployable, Lovable-synced. **No direct commits.**
- One **feature branch per task**: `feat/students-list`, `fix/fee-receipt`, `be/rls-policies`.
- Open a **PR → 1 review → squash-merge into main**. Keep PRs small (1 module / 1 feature).
- Pull `main` daily to stay current; resolve conflicts in your branch, not main.
- CI check before merge: `bun run build` + `bunx tsc --noEmit` must pass (see §6).

## 5. Your lane (backend) in build order

1. **Foundation** — apply `supabase/migrations/0001_init_multitenant.sql`, wire Supabase Auth,
   replace `demo-auth`. (docs/BACKEND-SETUP.md)
2. **Data layer** — reimplement `erp-store` repos against Supabase, keeping the same
   signatures so frontend keeps working.
3. **Tenant resolution** — `resolveTenant()` → DB lookup; feed `TenantProvider` per request.
4. **Integrations** — Razorpay (fees), MSG91/Gupshup + WhatsApp (comms), Storage (docs/photos).
5. **Per-module tables + RLS** — one migration per module, same `tenant_id` + policy pattern.

Publish each new repo signature/type as soon as it's agreed so frontend can start.

## 6. Conventions that prevent chaos
- **Types are the contract.** Change a shared type only via PR; announce it.
- **One module = one PR.** Don't mix a fee fix with a sidebar change.
- **Green main.** A PR merges only if `bun run build` and `bunx tsc --noEmit` pass.
- **Don't edit** `src/routeTree.gen.ts` (auto-generated).
- **Daily 15-min sync**: who's touching which shared file today (§3).
- **Board/tenant aware**: new features read `useTenant()` / `useBoard()` — never hardcode
  a school name, color, or board rule.
