import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  IdCard,
  MessageSquare,
  FileDown,
  Wallet,
  UserCheck,
} from "lucide-react";
// Read through the store, NOT the frozen seed modules. The seed arrays never
// receive records created at runtime, so loading a just-created student from
// them threw notFound() the instant you navigated to it.
import { studentRepo, feeRepo, parentRepo } from "@/lib/erp-store";

import type { Parent } from "@/lib/erp-data";
import type { Student, FeeInvoice } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/students/$id")({
  // `loader` MUST be declared before `head`. `head` is contextually typed with
  // `loaderData`, so if it appears first TypeScript resolves the loader generic
  // to its `undefined` default and `Route.useLoaderData()` becomes `undefined`.
  loader: ({ params }): { student: Student; invoices: FeeInvoice[]; guardians: Parent[] } => {
    const student = studentRepo.find(params.id);
    if (!student) throw notFound();
    return {
      student,
      invoices: feeRepo.invoicesForStudent(student.id),
      guardians: parentRepo.forStudent(student.id),
    };
  },
  head: ({ params }) => ({
    meta: [{ title: `Student ${params.id} — AVT NOVA` }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => <div className="p-6 text-sm text-muted-foreground">Student not found.</div>,
  component: StudentDetail,
});

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}

function StudentDetail() {
  const { student, invoices, guardians } = Route.useLoaderData();
  const totalDue = invoices.reduce((s: number, i: import("@/lib/mock-data").FeeInvoice) => s + (i.amount - i.paid), 0);
  const paid = invoices.reduce((s: number, i: import("@/lib/mock-data").FeeInvoice) => s + i.paid, 0);
  const attendancePct = 88 + (student.rollNo.charCodeAt(0) % 10);

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/students"><ArrowLeft className="mr-1 h-4 w-4" /> Back to students</Link>
      </Button>

      <div className="mb-4 flex flex-col gap-4 rounded-xl border bg-gradient-to-r from-primary/5 to-transparent p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-lg font-bold text-primary">
            {student.name.split(" ").map((p: string) => p[0]).slice(0, 2).join("")}
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Student · 360° Profile</div>
            <h1 className="mt-0.5 text-2xl font-bold tracking-tight">{student.name}</h1>
            <p className="text-sm text-muted-foreground">
              Adm #{student.admissionNo} · Roll {student.rollNo} · Class {student.className}-{student.section}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={student.status === "Active" ? "default" : "secondary"}>{student.status}</Badge>
          <Button variant="outline" size="sm"><UserCheck className="h-4 w-4" /> Attendance</Button>
          <Button variant="outline" size="sm"><Wallet className="h-4 w-4" /> Collect Fee</Button>
          <Button variant="outline" size="sm"><MessageSquare className="h-4 w-4" /> Message</Button>
          <Button variant="outline" size="sm"><IdCard className="h-4 w-4" /> Print ID</Button>
          <Button size="sm"><FileDown className="h-4 w-4" /> Full Report</Button>
        </div>
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Attendance</p><p className="mt-1 text-2xl font-semibold text-emerald-600">{attendancePct}%</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Fees Paid</p><p className="mt-1 text-2xl font-semibold">₹{paid.toLocaleString("en-IN")}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Outstanding</p><p className="mt-1 text-2xl font-semibold text-destructive">₹{totalDue.toLocaleString("en-IN")}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Guardians</p><p className="mt-1 text-2xl font-semibold">{guardians.length}</p></CardContent></Card>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="mb-4 flex flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="parents">Parents</TabsTrigger>
          <TabsTrigger value="academics">Academics</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
          <TabsTrigger value="exams">Exams</TabsTrigger>
          <TabsTrigger value="transport">Transport</TabsTrigger>
          <TabsTrigger value="library">Library</TabsTrigger>
          <TabsTrigger value="medical">Medical</TabsTrigger>
          <TabsTrigger value="ptm">PTM</TabsTrigger>
          <TabsTrigger value="documents">Docs</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="audit">Audit</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="text-base">Personal summary</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <Field label="Gender" value={student.gender} />
                <Field label="DOB" value={student.dob} />
                <Field label="Blood Group" value={student.bloodGroup} />
                <Field label="Admission Date" value={student.admissionDate} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-base">Alerts</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm">
                {student.feeStatus !== "Paid" ? <div className="rounded border border-amber-500/40 bg-amber-500/5 p-2">Outstanding fees pending payment.</div> : <div className="text-muted-foreground">No active alerts.</div>}
                {attendancePct < 90 ? <div className="rounded border border-amber-500/40 bg-amber-500/5 p-2">Attendance below 90% this term.</div> : null}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="personal">
          <Card>
            <CardContent className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-3">
              <Field label="Roll No" value={student.rollNo} />
              <Field label="Gender" value={student.gender} />
              <Field label="Date of Birth" value={student.dob} />
              <Field label="Blood Group" value={student.bloodGroup} />
              <Field label="Admission Date" value={student.admissionDate} />
              <Field label="Transport" value={student.transport ? "Yes" : "No"} />
              <Field label="Phone" value={student.phone} />
              <Field label="Email" value={student.email} />
              <div className="col-span-2 sm:col-span-3">
                <Field label="Address" value={student.address} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="parents">
          <div className="grid gap-3 sm:grid-cols-2">
            {guardians.length === 0 ? (
              <Card><CardContent className="p-6 text-sm text-muted-foreground">No linked parents. Use Allocation Center to link a guardian.</CardContent></Card>
            ) : guardians.map((g: import("@/lib/erp-data").Parent) => (
              <Link key={g.id} to="/parents/$id" params={{ id: g.id }}>
                <Card className="hover:border-primary/40">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold">{g.name}</div>
                        <div className="text-xs text-muted-foreground">{g.relationship} · {g.occupation}</div>
                      </div>
                      <Badge variant={g.portalActive ? "default" : "secondary"}>{g.portalActive ? "Portal" : "Offline"}</Badge>
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">{g.mobile} · {g.email}</div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="fees">
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {invoices.map((inv: import("@/lib/mock-data").FeeInvoice) => (
                  <div key={inv.id} className="flex items-center justify-between p-4">
                    <div>
                      <p className="font-medium">{inv.term}</p>
                      <p className="text-xs text-muted-foreground">Due {inv.dueDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm">₹{(inv.amount - inv.paid).toLocaleString("en-IN")} <span className="text-muted-foreground">/ ₹{inv.amount.toLocaleString("en-IN")}</span></p>
                      <Badge variant={inv.status === "Paid" ? "default" : inv.status === "Overdue" ? "destructive" : "secondary"} className="mt-1">{inv.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {["academics", "attendance", "exams", "transport", "library", "medical", "ptm", "documents", "timeline", "audit"].map((tab) => (
          <TabsContent key={tab} value={tab}>
            <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">
              This tab is wired to the AVT NOVA <span className="font-medium capitalize">{tab}</span> engine — data will render once the corresponding module is enabled.
            </CardContent></Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
