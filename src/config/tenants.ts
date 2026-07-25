// Tenant registry — the source of per-school branding + identity.
//
// TODAY: a static registry seeded from `schoolConfig` (single default tenant),
// so the app is fully multi-tenant-ready while still running on local config.
//
// LATER (Lovable Cloud): replace `resolveTenant()` with a DB lookup on the
// `tenants` table keyed by subdomain / custom domain. The shape below maps 1:1
// to that table — see docs/PRODUCT-ROADMAP.md §2 and supabase/migrations.

import { schoolConfig } from "./school";
import type { BoardCode } from "./boards";

export type TenantBranding = {
  /** Primary brand color as an oklch() string — drives the --primary theme token. */
  primaryColor: string;
  /** Logo + favicon URLs (Supabase Storage later; local/public for now). */
  logoUrl?: string;
  faviconUrl: string;
};

export type TenantConfig = {
  id: string;
  /** Subdomain slug — `stmarys` → stmarys.avtnova.in */
  slug: string;
  /** Optional own domain — erp.stmarys.edu.in */
  customDomain?: string;
  board: BoardCode;
  udiseCode?: string;
  emisSchoolCode?: string;
  branding: TenantBranding;

  // --- School identity (same shape as the legacy `schoolConfig`) ---
  name: string;
  shortName: string;
  motto: string;
  affiliation: string;
  academicYear: string;
  admissionStatus: string;
  address: {
    line1: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  phone: string;
  altPhone: string;
  email: string;
  admissionsEmail: string;
  workingHours: string;
  social: { facebook: string; instagram: string; youtube: string; linkedin: string };
  mapEmbed: string;
  stats: {
    yearsOfExcellence: number;
    students: number;
    faculty: number;
    alumni: number;
    boardResults: number;
    achievements: number;
  };
};

// The default tenant is the existing school config, upgraded with branding.
//
// `...schoolConfig` is spread FIRST so the tenant-specific keys below win. It
// used to be spread last, which silently overwrote the explicit `board` — the
// app therefore ran the CBSE preset while the code appeared to say
// "State Board". `board` now comes from schoolConfig (CBSE), matching
// schoolConfig.affiliation ("Affiliated to CBSE"). Set it explicitly below if a
// tenant's board ever differs from its schoolConfig.
export const DEFAULT_TENANT: TenantConfig = {
  ...schoolConfig,
  id: "tenant-default",
  slug: "vidyalaya",
  // Matches schoolConfig.affiliation ("Affiliated to CBSE"). Drives the
  // grading/exam/compliance preset via getBoardPreset() — see config/boards.ts.
  board: "CBSE",
  udiseCode: "33XXXXXXXXX",
  emisSchoolCode: "EMIS-VPS-0001",
  branding: {
    primaryColor: "oklch(0.42 0.14 262)", // matches the shipped --primary
    faviconUrl: "/favicon.ico",
  },
};

// A second demo tenant — proves the white-label works. Different name, board,
// brand color and identity, same code. Remove once the DB drives tenants.
export const STMARYS_TENANT: TenantConfig = {
  id: "tenant-stmarys",
  slug: "stmarys",
  board: "CBSE",
  udiseCode: "33YYYYYYYYY",
  emisSchoolCode: "EMIS-SMC-0002",
  branding: {
    primaryColor: "oklch(0.55 0.16 33)", // warm terracotta — visibly different from VPS blue
    faviconUrl: "/favicon.ico",
  },
  name: "St. Mary's Matriculation School",
  shortName: "SMMS",
  motto: "Faith · Wisdom · Service",
  affiliation: "Affiliated to CBSE · Affiliation No. 7654321",
  academicYear: "2025-26",
  admissionStatus: "Admissions Open for 2026-27",
  address: {
    line1: "45 Cathedral Road",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600086",
    country: "India",
  },
  phone: "+91 44 2811 0000",
  altPhone: "+91 90000 12345",
  email: "office@stmarys.edu.in",
  admissionsEmail: "admissions@stmarys.edu.in",
  workingHours: "Mon – Fri · 8:00 AM – 3:30 PM",
  social: DEFAULT_TENANT.social,
  mapEmbed: DEFAULT_TENANT.mapEmbed,
  stats: {
    yearsOfExcellence: 68,
    students: 3200,
    faculty: 210,
    alumni: 22000,
    boardResults: 99,
    achievements: 400,
  },
};

/** Every known tenant, keyed by slug. Replace with a DB query once live. */
export const tenantRegistry: Record<string, TenantConfig> = {
  [DEFAULT_TENANT.slug]: DEFAULT_TENANT,
  [STMARYS_TENANT.slug]: STMARYS_TENANT,
};

const TENANT_STORAGE_KEY = "avtnova.tenant";

/**
 * Client-side tenant resolution for local demos / preview.
 * Priority: `?tenant=<slug>` query → remembered choice → hostname → default.
 * A `?tenant=` choice is persisted so it survives navigation.
 * In production this is replaced by server-side host resolution + a DB lookup.
 */
export function resolveTenantFromClient(): TenantConfig {
  if (typeof window === "undefined") return DEFAULT_TENANT;
  const q = new URLSearchParams(window.location.search).get("tenant");
  if (q && tenantRegistry[q]) {
    window.localStorage.setItem(TENANT_STORAGE_KEY, q);
    return tenantRegistry[q];
  }
  const stored = window.localStorage.getItem(TENANT_STORAGE_KEY);
  if (stored && tenantRegistry[stored]) return tenantRegistry[stored];
  return resolveTenant(window.location.host);
}

/** Extract a tenant slug from a hostname (`stmarys.avtnova.in` → `stmarys`). */
export function slugFromHost(host: string | undefined): string | null {
  if (!host) return null;
  const hostname = host.split(":")[0].toLowerCase();
  // custom-domain match first
  const byDomain = Object.values(tenantRegistry).find((t) => t.customDomain === hostname);
  if (byDomain) return byDomain.slug;
  const [sub] = hostname.split(".");
  if (!sub || sub === "www" || sub === "localhost" || sub === "app") return null;
  return sub;
}

/**
 * Resolve the active tenant. `host` is optional so this works on both
 * server (pass request host) and client (pass window.location.host).
 * Falls back to DEFAULT_TENANT so the app always renders.
 */
export function resolveTenant(host?: string): TenantConfig {
  const slug = slugFromHost(host);
  return (slug && tenantRegistry[slug]) || DEFAULT_TENANT;
}
