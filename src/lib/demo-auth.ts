// Development-only demo authentication.
// NOT a security boundary — replace with real auth (Supabase / Lovable Cloud) before production.

export type DemoRole =
  | "super-admin"
  | "principal"
  | "teacher"
  | "student"
  | "parent"
  | "accountant"
  | "admission";

export type DemoAccount = {
  role: DemoRole;
  label: string;
  description: string;
  userId: string;
  email: string;
  password: string;
  landing: string;
};

export const demoAccounts: DemoAccount[] = [
  {
    role: "super-admin",
    label: "Super Admin",
    description: "Full platform, schools, users, security & audit.",
    userId: "superadmin",
    email: "superadmin@school.demo",
    password: "Demo@123",
    landing: "/dashboard/super-admin",
  },
  {
    role: "principal",
    label: "Principal",
    description: "School overview, staff, academics & approvals.",
    userId: "principal",
    email: "principal@school.demo",
    password: "Demo@123",
    landing: "/dashboard/principal",
  },
  {
    role: "teacher",
    label: "Teacher",
    description: "Classes, attendance, homework & marks entry.",
    userId: "teacher",
    email: "teacher@school.demo",
    password: "Demo@123",
    landing: "/dashboard/teacher",
  },
  {
    role: "student",
    label: "Student",
    description: "Timetable, homework, results & fees.",
    userId: "student",
    email: "student@school.demo",
    password: "Demo@123",
    landing: "/dashboard/student",
  },
  {
    role: "parent",
    label: "Parent",
    description: "Child progress, attendance, fees & transport.",
    userId: "parent",
    email: "parent@school.demo",
    password: "Demo@123",
    landing: "/dashboard/parent",
  },
  {
    role: "accountant",
    label: "Accountant",
    description: "Collections, cash book, receivables & reports.",
    userId: "accountant",
    email: "accountant@school.demo",
    password: "Demo@123",
    landing: "/dashboard/accountant",
  },
  {
    role: "admission",
    label: "Admission / CRM",
    description: "Leads, enquiries, funnel & counselor tasks.",
    userId: "admission",
    email: "admission@school.demo",
    password: "Demo@123",
    landing: "/dashboard/admission",
  },
];

const STORAGE_KEY = "vidyalaya.demoSession";

export type DemoSession = {
  role: DemoRole;
  name: string;
  email: string;
  loggedInAt: string;
};

export function isDemoEnabled(): boolean {
  // Demo login is gated by env; defaults to true in dev/preview.
  const flag = (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_ENABLE_DEMO_LOGIN;
  return flag !== "false";
}

export function findDemoAccount(identifier: string, password: string): DemoAccount | null {
  const id = identifier.trim().toLowerCase();
  return (
    demoAccounts.find(
      (a) => (a.userId === id || a.email.toLowerCase() === id) && a.password === password,
    ) ?? null
  );
}

export function setDemoSession(account: DemoAccount): void {
  if (typeof window === "undefined") return;
  const session: DemoSession = {
    role: account.role,
    name: account.label,
    email: account.email,
    loggedInAt: new Date().toISOString(),
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DemoSession;
  } catch {
    return null;
  }
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
