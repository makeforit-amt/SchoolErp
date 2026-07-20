# AVT NOVA — School ERP Product Roadmap (Tamil Nadu SaaS)

> Turning the current prototype into a multi-tenant, white-label SaaS product
> sold to Tamil Nadu schools. This plan builds on what already exists in the repo.

> **Locked decisions:**
> - **Backend:** Lovable Cloud (Supabase under the hood) — Auth + Postgres + RLS + Storage.
> - **Board scope:** Both TN State Board (Samacheer Kalvi) **and** CBSE from day one —
>   board-agnostic core with a `board` preset that switches grading, exam structure,
>   report-card format, and compliance fields.

---

## 1. Product Vision

A **Tamil-first, TN-compliance-first** school ERP sold as SaaS to private + matriculation
+ CBSE schools in Tamil Nadu. Each school is a **tenant** with its own branding, domain,
data, and users. One codebase serves every school.

**The wedge vs. Fedena / Teachmint / Entab / MyClassboard:**
- Native **Tamil UI** (bilingual) — most national players are English-only.
- Built-in **TN government compliance**: EMIS, UDISE+, RTE 25%, community/scholarship, SSLC/HSC.
- **WhatsApp-first** parent communication (what TN parents actually use).
- Per-school **public website** included (you already built `_site.*` — turn it into a product).

---

## 2. Multi-Tenancy & White-Label ("dynamic name + icon")

This is the single most important architectural change. Today `schoolConfig` is a static
object. It must become **per-tenant data loaded at runtime**.

### Tenant model
```
Trust / Group  ─┬─ School (branch)  ─┬─ Users (roles)
                │                     └─ Students, Staff, Fees, ...
                └─ School (branch) ...
```

### `tenants` table (Postgres)
| column | purpose |
|---|---|
| `id` | tenant/school id (`school_id` on every other table) |
| `slug` | subdomain — `stmarys` → `stmarys.avtnova.in` |
| `custom_domain` | optional own domain — `erp.stmarys.edu.in` |
| `name`, `short_name`, `motto` | branding text |
| `logo_url`, `favicon_url` | branding images (Supabase Storage) |
| `primary_color`, `theme` | drives Tailwind CSS variables |
| `board`, `affiliation`, `udise_code`, `emis_school_code` | TN identity |
| `address`, `phone`, `email`, `social` | contact (already in `schoolConfig`) |
| `plan`, `status`, `valid_till` | billing / subscription state |
| `language_default` | `ta` or `en` |

### How the dynamic branding flows
1. **Resolve tenant** on load — from subdomain / custom domain, or the logged-in user's `school_id`.
2. Fetch tenant config → put it in a **`TenantProvider`** React context.
3. Replace every `import { schoolConfig }` with a **`useTenant()`** hook.
   - Files to migrate: `app-sidebar.tsx`, `role-shell.tsx`, `_auth.login.tsx`,
     `site-header.tsx`, `site-footer.tsx`, all `_site.*` pages, `__root.tsx`.
4. **Dynamic icon + title + theme** in `__root.tsx` head:
   - `<title>` from `tenant.name`
   - `<link rel="icon" href={tenant.favicon_url}>`
   - inject `<style>:root{ --primary: {tenant.primary_color} ... }</style>`
     (you already use CSS-variable shadcn theming, so colors change with zero component edits)
5. Keep **`productConfig` (AVT NOVA)** for *your* platform surfaces (login chrome, super-admin).
   On the top-tier plan, hide it fully = complete white-label.

> Result: same code, but St. Mary's sees their logo/name/color/domain, and Vidyalaya sees theirs.

---

## 3. Technology Stack (current → target)

| Layer | Now | Target (recommended) |
|---|---|---|
| Frontend | TanStack Start + React 19 + Tailwind v4 + shadcn | **Keep** — it's the right choice |
| State/data | In-memory `erp-store.ts` (`useSyncExternalStore`) | **React Query + Supabase client** (keep repo pattern, swap the internals) |
| Backend + DB | none (mock) | **Lovable Cloud (Supabase/Postgres)** ✅ committed |
| Tenant isolation | none | **Postgres Row-Level Security** on `school_id` (single DB, shared schema) |
| Auth | `demo-auth.ts` (localStorage) | **Supabase Auth** — email + phone OTP; roles via JWT claims |
| Payments | none | **Razorpay** (UPI/card/netbanking) + counter collection; webhooks for reconciliation |
| SMS / WhatsApp | none | **MSG91 / Gupshup** SMS + **WhatsApp Business API** |
| Email | none | **Resend** or SES |
| File storage | none | **Supabase Storage / Cloudflare R2** (photos, TC, certs) |
| PDF (receipts, TC, report cards, hall tickets) | none | server-side render (react-pdf / puppeteer service) |
| Hosting | Cloudflare (nitro target) | **Keep Cloudflare** front + Supabase managed back |
| Mobile | none | **PWA first** (installable, offline attendance) → React Native/Expo later |
| Monitoring | Lovable error reporting | **+ Sentry + PostHog** |

**Why Lovable Cloud (committed):** already wired into your Lovable project, gives
Auth + Postgres + RLS + Storage + Realtime in one, and RLS is the cleanest way to
guarantee one school can never read another's data. Supabase is the engine underneath,
so nothing here is locked away if you later move off Lovable.

**Board-agnostic core (committed — both boards day one):** add a `board` enum
(`State Board` | `CBSE` | `ICSE` | `Matriculation`) to `schools`, and drive these off it:
- **Grading**: State Board FA/SA + marks; CBSE grades/CGPA.
- **Exam structure & report card** template per board.
- **Compliance fields**: EMIS/UDISE shown for all; SSLC/HSC vs CBSE board-exam flows.
Keep one data model; branch only the presets — never fork the codebase per board.

**Multi-tenancy pattern:** single database, `school_id` column on every table + RLS
policies. Simplest to operate; scales comfortably to hundreds of schools before you'd
consider schema-per-tenant.

---

## 4. Module Roadmap (phased)

Legend: 🟢 already scaffolded in repo · 🟡 partial · 🔴 new

### Phase 0 — Foundation (do before any school pays)
- 🔴 Real auth (Supabase) — replace `demo-auth.ts`
- 🔴 Multi-tenant schema + RLS
- 🔴 Dynamic white-label branding (Section 2)
- 🔴 RBAC — granular permissions per role (super-admin, principal, teacher, accountant, admission, student, parent)
- 🟡 Wire `erp-store` repos to real API (keep the repo interface, replace bodies)
- 🔴 School onboarding / setup wizard + data-migration importer (Excel → students/staff)

### Phase 1 — MVP Core SIS (this is what sells first — replaces their registers)
1. 🟢 **Student Information System** — admission, EMIS/UDISE, profiles, promotion, TC, status lifecycle *(already strong)*
2. 🟢 **Staff/HR master** — teachers + employees *(already scaffolded)*
3. 🟡 **Attendance** — daily + period; auto SMS/WhatsApp to absentees; biometric-ready
4. 🟡 **Fees** — heads/terms, RTE + community concessions, Razorpay + counter, PDF receipts, dues reports
5. 🟡 **Communication** — announcements, circulars, SMS/WhatsApp, absentee alerts
6. 🟢 **Timetable & Allocations** *(scaffolded)*
7. 🟢 **Role dashboards & reports** *(scaffolded — fix the accountant/admission 404 bug)*

### Phase 2 — Academics & Engagement (retention + parent love)
8. 🟡 **Exams & Results** — FA/SA (state board) + CBSE grading, marks entry, PDF report cards, **SSLC/HSC public exam** support, rank list, hall tickets
9. 🟡 **Academics/LMS** — homework/diary, syllabus tracking, study materials, lesson plans
10. 🔴 **Parent & Student portal/app** — attendance, marks, fees, homework, timetable, PTM
11. 🟢 **PTM** *(scaffolded)*
12. 🟡 **Transport** — routes, stops, vehicle, driver, allocation, **live GPS**, transport fees
13. 🟡 **Library** — catalog, issue/return, fines

### Phase 3 — Operations & Enterprise (bigger schools / higher tier)
14. 🟡 **Payroll** — salary structure, runs, payslips, PF/ESI/PT, bank advice
15. 🟡 **Accounts/Finance** — vouchers, ledgers, cash/bank book, trial balance
16. 🟡 **Inventory & Assets** · 17. 🟡 **Hostel** · 18. 🟡 **Certificates** (bonafide/conduct/TC/custom)
19. 🟡 **Approvals workflow engine** · 20. 🟡 **Visitor mgmt (QR gate pass)**
21. 🟡 **Complaints/grievance (SLA)** · 22. 🟡 **Medical/health** · 23. 🟡 **Document vault**

### Phase 4 — Intelligence & Scale
- Analytics/BI + predictive (at-risk students, fee-default, dropout)
- **Government report exports** — EMIS, UDISE+, RTE returns
- Biometric/RFID attendance integration
- Native mobile apps (push notifications)
- AI assistant — draft fee reminders, report-card remarks, parent replies
- Multi-branch / trust consolidation dashboards
- **Per-school public website** (productize your `_site.*` tree)

---

## 5. Tamil Nadu Compliance Checklist (your differentiator)
- [ ] **EMIS** number per student + school EMIS code *(field already exists)*
- [ ] **UDISE+** school code + annual data export
- [ ] **RTE 25%** free-quota admission tracking & reporting
- [ ] **Community/caste** categories (BC/MBC/SC/ST) + **First Graduate** & govt scholarships *(fields exist)*
- [ ] **SSLC (X) & HSC (XII)** public exam workflow, hall tickets, marks
- [ ] **Fee Determination Committee** compliant fee structure
- [ ] **Bilingual Tamil/English** UI (i18n)
- [ ] **Aadhaar** linking for students/staff
- [ ] **Samacheer Kalvi** subject/grade structure presets

---

## 6. Monetization

**Model:** annual SaaS, priced by student count.

| Tier | Modules | Rough positioning |
|---|---|---|
| **Starter** | SIS, Attendance, Fees, Communication | small schools, entry price |
| **Pro** | + Academics, Exams, Transport, Parent/Student portal | most schools |
| **Enterprise** | + Payroll, Accounts, HR, custom domain, full white-label, API | trusts / big schools |

**Add-ons (recurring margin):** SMS/WhatsApp credit packs, payment-gateway MDR share,
branded mobile app, per-school website, one-time onboarding + data-migration fee.

**Go-to-market:** 2–3 pilot schools in one district (free for one term) → references →
district-by-district. Lead with Tamil UI + WhatsApp + TN compliance.

---

## 7. Immediate Next Steps (in order, when you're ready to build)
1. Fix the **accountant/admission dashboard 404** (landing slugs vs `VALID_ROLES`).
2. Stand up **Lovable Cloud** + `tenants`, `schools`, `users` tables with RLS (`school_id` everywhere).
3. Build **`TenantProvider` + `useTenant()`**; migrate `schoolConfig` consumers.
4. Make **name/logo/favicon/theme dynamic** in `__root.tsx`.
5. Replace **`demo-auth`** with Lovable Cloud Auth + RBAC.
6. Add the **`board` preset** switch (State Board / CBSE) to schools + grading/exam config.
7. Wire **one module end-to-end** (Students) to real DB as the reference pattern, then repeat.

_Status: plan only — no build started yet. Say the word to begin at step 1._
