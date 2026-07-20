// Tenant context — provides the active school's branding/identity to the whole
// app via `useTenant()`, and applies dynamic favicon + theme color at runtime.
//
// SSR-safe: the provider is seeded with DEFAULT_TENANT so server and first client
// render match (single tenant today). Once Lovable Cloud is live, resolve the
// tenant per request/host and pass it in as `initial`.

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_TENANT,
  resolveTenant,
  resolveTenantFromClient,
  type TenantConfig,
} from "@/config/tenants";
import { getBoardPreset, type BoardPreset } from "@/config/boards";

type TenantContextValue = {
  tenant: TenantConfig;
  board: BoardPreset;
};

const TenantContext = createContext<TenantContextValue>({
  tenant: DEFAULT_TENANT,
  board: getBoardPreset(DEFAULT_TENANT.board),
});

export function TenantProvider({
  children,
  initial,
}: {
  children: ReactNode;
  initial?: TenantConfig;
}) {
  // SSR + first client render use `initial` (or default) so hydration matches.
  // After mount, resolve the real tenant from the URL / host on the client.
  // In production, pass a server-resolved `initial` and this effect is a no-op.
  const [tenant, setTenant] = useState<TenantConfig>(initial ?? DEFAULT_TENANT);
  useEffect(() => {
    if (initial) return;
    setTenant(resolveTenantFromClient());
  }, [initial]);

  const value = useMemo<TenantContextValue>(
    () => ({ tenant, board: getBoardPreset(tenant.board) }),
    [tenant],
  );

  return (
    <TenantContext.Provider value={value}>
      <TenantBrandingEffect tenant={tenant} />
      {children}
    </TenantContext.Provider>
  );
}

/** Access the active tenant's identity + branding. */
export function useTenant(): TenantConfig {
  return useContext(TenantContext).tenant;
}

/** Access the active tenant's board preset (grading, exams, compliance). */
export function useBoard(): BoardPreset {
  return useContext(TenantContext).board;
}

/**
 * Applies the tenant's favicon + primary color to the live document.
 * Client-only side effect — no output, hydration-safe.
 */
function TenantBrandingEffect({ tenant }: { tenant: TenantConfig }) {
  useEffect(() => {
    if (typeof document === "undefined") return;

    // Dynamic primary color → theme token.
    document.documentElement.style.setProperty("--primary", tenant.branding.primaryColor);
    document.documentElement.style.setProperty(
      "--sidebar-primary",
      tenant.branding.primaryColor,
    );

    // Dynamic favicon.
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = tenant.branding.faviconUrl;
  }, [tenant]);

  return null;
}

/** Re-export the host-based resolver for future per-request wiring. */
export { resolveTenant };
