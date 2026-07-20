import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { dashboardStats, students, feeInvoices } from "@/lib/mock-data";
import {
  Users,
  UserCheck,
  IndianRupee,
  AlertCircle,
  Building2,
  Target,
  BadgeCheck,
  TrendingUp,
  Wallet,
  ClipboardList,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

export const Route = createFileRoute("/_app/dashboard/")({
  head: () => ({
    meta: [
      { title: "Management Command Center — AVT NOVA" },
      { name: "description", content: "Executive overview: students, attendance, fees, admissions and approvals." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
});

function fmtInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

type Tone = "primary" | "success" | "warning" | "danger";
const toneMap: Record<Tone, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  warning: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  danger: "bg-destructive/15 text-destructive",
};

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "primary",
  to,
}: {
  label: string;
  value: string;
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: Tone;
  to?: string;
}) {
  const body = (
    <CardContent className="flex items-start justify-between p-5">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
        {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
      </div>
      <div className={`shrink-0 rounded-md p-2 ${toneMap[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
    </CardContent>
  );
  return to ? (
    <Link to={to} className="block">
      <Card className="transition-colors hover:border-primary/40">{body}</Card>
    </Link>
  ) : (
    <Card>{body}</Card>
  );
}

const approvals = [
  {
    id: "APR-2041",
    type: "Fee Concession",
    student: "Aarav Sharma · Grade VIII-A",
    reason: "Sibling concession request",
    amount: "-₹6,000",
    priority: "High" as const,
    pendingFor: "3h",
  },
  {
    id: "APR-2042",
    type: "TC Approval",
    student: "Diya Menon · Grade V-B",
    reason: "Relocation to Bengaluru",
    amount: "—",
    priority: "Medium" as const,
    pendingFor: "6h",
  },
  {
    id: "APR-2043",
    type: "Purchase Request",
    student: "Science Lab · ₹42,300",
    reason: "Chemistry consumables reorder",
    amount: "₹42,300",
    priority: "Medium" as const,
    pendingFor: "1d",
  },
  {
    id: "APR-2044",
    type: "Fee Refund",
    student: "Kiara Iyer · Grade II-A",
    reason: "Transport route unavailable",
    amount: "-₹2,800",
    priority: "Low" as const,
    pendingFor: "2d",
  },
];

const risks = [
  { label: "Attendance below 75%", value: "18 students", tone: "warning" as const },
  { label: "Consecutive absence (5+ days)", value: "4 students", tone: "danger" as const },
  { label: "Fee overdue > 90 days", value: "11 students", tone: "danger" as const },
  { label: "Cash tally mismatch", value: "Tallied", tone: "success" as const },
  { label: "Library overdue > 14 days", value: "23 books", tone: "warning" as const },
  { label: "Vehicle maintenance overdue", value: "1 bus", tone: "warning" as const },
];

const cashAbstract = [
  { label: "Opening cash", value: 42500 },
  { label: "Fee collection (cash)", value: 68400 },
  { label: "Other cash receipts", value: 4200 },
  { label: "Cash expenses", value: -12800 },
  { label: "Refunds", value: -2800 },
  { label: "Bank deposit", value: -45000 },
];

function DashboardPage() {
  const stats = dashboardStats();
  const recent = students.slice(0, 6);
  const overdue = feeInvoices.filter((i) => i.status === "Overdue").slice(0, 6);

  const closing = cashAbstract.reduce((s, r) => s + r.value, 0);

  return (
    <div>
      <PageHeader
        title="Management Command Center"
        description="Live snapshot of students, attendance, fees, admissions and management attention."
      />

      {/* Row 1 — Primary KPIs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Students" value={String(stats.total)} hint={`${stats.active} active`} icon={Users} to="/students" />
        <StatCard label="Attendance Today" value="92.4%" hint="Across all sections" icon={UserCheck} tone="success" to="/attendance" />
        <StatCard label="Fees Collected" value={fmtInr(stats.collected)} hint={`${stats.invoices} invoices`} icon={IndianRupee} tone="success" to="/fees" />
        <StatCard label="Outstanding" value={fmtInr(stats.outstanding)} hint="Across all terms" icon={AlertCircle} tone="danger" to="/fees" />
      </div>

      {/* Row 2 — Secondary KPIs */}
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Staff" value="128" hint="118 present today" icon={Building2} />
        <StatCard label="Admission Pipeline" value="74" hint="27 new leads this week" icon={Target} tone="primary" />
        <StatCard label="Academic Score (Avg)" value="72%" hint="Pass rate 96%" icon={TrendingUp} tone="success" />
        <StatCard label="Attention Needed" value="9" hint="Approvals waiting" icon={BadgeCheck} tone="warning" />
      </div>

      {/* Row 3 — Attention + Cash abstract */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <BadgeCheck className="h-4 w-4 text-primary" /> Management attention
            </CardTitle>
            <Badge variant="secondary">{approvals.length} pending</Badge>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {approvals.map((a) => (
                <div key={a.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 px-5 py-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold">{a.type}</span>
                      <span className="text-[11px] text-muted-foreground">#{a.id}</span>
                      <Badge
                        variant={a.priority === "High" ? "destructive" : "outline"}
                        className="h-5 px-1.5 text-[10px]"
                      >
                        {a.priority}
                      </Badge>
                    </div>
                    <div className="mt-0.5 truncate text-sm text-foreground/80">{a.student}</div>
                    <div className="truncate text-xs text-muted-foreground">{a.reason}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">{a.amount}</div>
                    <div className="text-[11px] text-muted-foreground">{a.pendingFor} pending</div>
                  </div>
                  <div className="col-span-2 flex gap-2 sm:col-span-1">
                    <Button size="sm" variant="outline" className="h-7 text-xs">Reject</Button>
                    <Button size="sm" className="h-7 text-xs">Approve</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Wallet className="h-4 w-4 text-primary" /> Daily cash abstract
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y">
              {cashAbstract.map((r) => (
                <div key={r.label} className="flex items-center justify-between py-2 text-sm">
                  <span className="text-foreground/80">{r.label}</span>
                  <span className={r.value < 0 ? "text-destructive" : "text-foreground"}>
                    {fmtInr(r.value)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-3 text-sm font-semibold">
                <span>Expected closing</span>
                <span>{fmtInr(closing)}</span>
              </div>
            </div>
            <Badge variant="secondary" className="mt-4">Status: Tallied</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Row 4 — Recent + Overdue */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-primary" />
              Recent admissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y">
              {recent.map((s) => (
                <div key={s.id} className="flex items-center justify-between py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{s.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      Adm #{s.admissionNo} · Class {s.className}-{s.section}
                    </p>
                  </div>
                  <Badge variant="secondary">{s.admissionDate}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Overdue fees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y">
              {overdue.map((inv) => {
                const stu = students.find((s) => s.id === inv.studentId)!;
                return (
                  <div key={inv.id} className="flex items-center justify-between py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{stu.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {inv.term} · Due {inv.dueDate}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-destructive">
                      {fmtInr(inv.amount - inv.paid)}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 5 — Risks */}
      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldAlert className="h-4 w-4 text-amber-600" />
              Risk & exception center
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {risks.map((r) => (
              <div key={r.label} className="flex items-center justify-between rounded-md border p-3">
                <span className="text-sm text-foreground/80">{r.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${toneMap[r.tone]}`}
                >
                  {r.value}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Row 6 — Quick nav */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Students", to: "/students", icon: Users },
          { label: "Attendance", to: "/attendance", icon: UserCheck },
          { label: "Fees", to: "/fees", icon: IndianRupee },
          { label: "Approvals", to: "/dashboard", icon: ClipboardList },
        ].map((q) => (
          <Link
            key={q.to}
            to={q.to}
            className="group flex items-center justify-between rounded-lg border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/50"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-primary/10 p-2 text-primary">
                <q.icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold">{q.label}</span>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </div>
  );
}
