// Product-level branding for the AVT NOVA School ERP platform.
// Kept separate from `schoolConfig` (the customer school's own identity).

export const productConfig = {
  name: "AVT NOVA",
  tagline: "Smart School ERP & Education Management Platform",
  short: "AVT NOVA",
  portalName: "AVT NOVA Secure Portal",
  browserTitle: "AVT NOVA | School ERP",
  version: "1.0.0",
  supportEmail: "support@avtnova.io",
} as const;

export type ProductConfig = typeof productConfig;
