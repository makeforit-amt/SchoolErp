import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { GraduationCap, ShieldCheck, KeyRound, Users } from "lucide-react";
import { useTenant } from "@/lib/tenant-context";

export const Route = createFileRoute("/_auth")({
  component: AuthLayout,
});

function AuthLayout() {
  const tenant = useTenant();
  return (
    <div className="grid min-h-dvh bg-background lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sidebar/95 via-sidebar/90 to-primary/70" />
        <div className="relative flex h-full flex-col justify-between p-10 text-white">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 backdrop-blur">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-bold">{tenant.name}</div>
              <div className="text-[11px] text-white/70">{tenant.affiliation}</div>
            </div>
          </Link>
          <div className="max-w-md">
            <h2 className="text-3xl font-bold leading-tight tracking-tight">
              Secure School Management Portal
            </h2>
            <p className="mt-3 text-sm text-white/80">
              One connected platform for students, parents, teachers and
              management — safely accessed with your school credentials.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { Icon: ShieldCheck, label: "Secure access" },
                { Icon: Users, label: "Role-based" },
                { Icon: KeyRound, label: "Protected data" },
              ].map((t) => (
                <div key={t.label} className="rounded-lg border border-white/15 bg-white/5 p-3 text-xs backdrop-blur">
                  <t.Icon className="h-4 w-4 text-white/80" />
                  <div className="mt-2 font-medium">{t.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-xs text-white/60">
            © {new Date().getFullYear()} {tenant.name}
          </div>
        </div>
      </aside>

      {/* Form panel */}
      <section className="flex flex-col">
        <header className="flex items-center justify-between border-b border-border/60 px-6 py-4 lg:hidden">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
              <GraduationCap className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold">{tenant.shortName}</span>
          </Link>
          <Link to="/" className="text-xs font-medium text-muted-foreground hover:text-foreground">
            ← Back to website
          </Link>
        </header>
        <div className="flex flex-1 items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-[440px]">
            <Outlet />
          </div>
        </div>
        <footer className="hidden items-center justify-between border-t border-border/60 px-6 py-4 text-xs text-muted-foreground lg:flex">
          <Link to="/" className="hover:text-foreground">← Back to website</Link>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-foreground">Privacy</a>
            <a href="/terms" className="hover:text-foreground">Terms</a>
          </div>
        </footer>
      </section>
    </div>
  );
}
