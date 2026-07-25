import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
// Read through the store, not the frozen seed array — see _app.students.$id.tsx.
import { teacherRepo } from "@/lib/erp-store";

import type { Teacher } from "@/lib/erp-data";

export const Route = createFileRoute("/_app/teachers/$id")({
  loader: ({ params }): { teacher: Teacher } => {
    const teacher = teacherRepo.find(params.id);
    if (!teacher) throw notFound();
    return { teacher };
  },
  notFoundComponent: () => <div className="p-6 text-sm text-muted-foreground">Teacher not found.</div>,
  component: TeacherDetail,
});

function Field({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}

function TeacherDetail() {
  const { teacher: t } = Route.useLoaderData();
  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/teachers"><ArrowLeft className="mr-1 h-4 w-4" /> Back to teachers</Link>
      </Button>
      <PageHeader
        title={t.name}
        description={`${t.designation} · ${t.department} · ${t.employeeId}`}
        actions={<Badge variant={t.status === "Active" ? "default" : "secondary"}>{t.status}</Badge>}
      />

      <Tabs defaultValue="overview">
        <TabsList className="mb-4 flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="allocations">Allocations</TabsTrigger>
          <TabsTrigger value="timetable">Timetable</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <Card>
            <CardHeader><CardTitle className="text-base">Profile</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <Field label="Gender" value={t.gender} />
              <Field label="Qualification" value={t.qualification} />
              <Field label="Experience" value={`${t.experienceYears} yrs`} />
              <Field label="Mobile" value={t.mobile} />
              <Field label="Email" value={t.email} />
              <Field label="Join Date" value={t.joinDate} />
              <Field label="Class Teacher Of" value={t.classTeacherOf ?? "—"} />
              <Field label="Workload" value={`${t.workloadPerWeek} periods/week`} />
              <Field label="Attendance" value={`${t.attendancePct}%`} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="allocations">
          <Card>
            <CardHeader><CardTitle className="text-base">Subject & class allocations</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Subjects</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {t.subjects.map((s: string) => <Badge key={s} variant="outline">{s}</Badge>)}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Classes / Sections</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {t.classes.map((c: string) => <Badge key={c}>{c}</Badge>)}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="timetable">
          <Card><CardContent className="p-6 text-sm text-muted-foreground">Weekly timetable visualisation will render here once the timetable engine is wired.</CardContent></Card>
        </TabsContent>
        <TabsContent value="attendance">
          <Card><CardContent className="p-6 text-sm text-muted-foreground">Attendance history and leave summary coming soon.</CardContent></Card>
        </TabsContent>
        <TabsContent value="performance">
          <Card><CardContent className="p-6 text-sm text-muted-foreground">Performance ratings, appraisals and PTM feedback aggregation.</CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
