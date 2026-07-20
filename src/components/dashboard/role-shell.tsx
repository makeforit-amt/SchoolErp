import { Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getDemoSession, clearDemoSession, type DemoRole } from "@/lib/demo-auth";
import { LogOut, ArrowRight } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export type DashboardTile = {
  label: string;
  value: string;
  hint?: string;
  tone?: "primary" | "success" | "warning" | "danger" | "muted";
  icon?: React.ComponentType<{ className?: string }>;
};

const toneMap = {
  primary: "bg-primary/10 text-primary",
  success: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  warning: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  danger: "bg-destructive/15 text-destructive",
  muted: "bg-muted text-muted-foreground",
} as const;

export function RoleHeader({
  title,
  subtitle,
  role,
}: {
  title: string;
  subtitle: string;
  role: DemoRole;
}) {
  const session = typeof window !== "undefined" ? getDemoSession() : null;
  const navigate = useNavigate();
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  return (
    <header className="mb-6 flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {greet}, {session?.name ?? title}
        </div>
        <h1 className="mt-1 truncate text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="capitalize">
          {role.replace("-", " ")}
        </Badge>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            clearDemoSession();
            navigate({ to: "/login" });
          }}
        >
          <LogOut className="h-4 w-4" /> Sign out
        </Button>
      </div>
    </header>
  );
}

export function KpiGrid({ tiles }: { tiles: DashboardTile[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map((t) => {
        const Icon = t.icon;
        return (
          <Card key={t.label}>
            <CardContent className="flex items-start justify-between p-5">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {t.label}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">{t.value}</p>
                {t.hint ? (
                  <p className="mt-1 text-xs text-muted-foreground">{t.hint}</p>
                ) : null}
              </div>
              {Icon ? (
                <div className={`shrink-0 rounded-md p-2 ${toneMap[t.tone ?? "primary"]}`}>
                  <Icon className="h-5 w-5" />
                </div>
              ) : null}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export function QuickLinks({
  items,
}: {
  items: { label: string; to: string; description?: string }[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick actions</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 sm:grid-cols-2">
        {items.map((it) => (
          <Link
            key={it.to}
            to={it.to}
            className="group flex items-start justify-between rounded-md border p-3 transition-colors hover:border-primary/40 hover:bg-accent/50"
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold">{it.label}</div>
              {it.description ? (
                <div className="text-xs text-muted-foreground">{it.description}</div>
              ) : null}
            </div>
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
