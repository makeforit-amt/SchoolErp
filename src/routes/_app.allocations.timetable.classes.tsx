import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft } from "lucide-react";
import { teacherRepo, allocationRepo, masterOptions } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/allocations/timetable/classes")({
  head: () => ({ meta: [{ title: "Class Timetables — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: ClassTimetableView,
});

const curriculum: Record<string, number> = {
  Mathematics: 6, "English Language": 5, Science: 5, Physics: 4, Chemistry: 4,
  Biology: 4, Hindi: 4, "Social Studies": 4, "Computer Science": 3, "Physical Education": 2,
};

function ClassTimetableView() {
  const [cls, setCls] = useState("VI");
  const [sec, setSec] = useState("A");
  const allocations = allocationRepo.useAll();
  const teachers = teacherRepo.useAll();

  const rows = useMemo(() => {
    return Object.entries(curriculum).map(([subject, required]) => {
      const matching = allocations.filter((a) => a.className === cls && a.section === sec && a.subject.includes(subject.split(" ")[0]));
      const allocated = matching.reduce((s, a) => s + a.periodsPerWeek, 0);
      const teacher = matching[0] ? teachers.find((t) => t.id === matching[0].teacherId) : undefined;
      const remaining = required - allocated;
      const status = allocated === 0 ? "Incomplete" : remaining > 0 ? "Incomplete" : remaining < 0 ? "Conflict" : "Complete";
      return { subject, required, allocated, remaining, teacher: teacher?.name ?? "—", status };
    });
  }, [allocations, teachers, cls, sec]);

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/allocations"><ArrowLeft className="mr-1 h-4 w-4" /> Allocation Center</Link>
      </Button>
      <PageHeader title="Class-Centric Timetable" description="Curriculum coverage per class-section, live from teacher allocations." />

      <Card className="mb-4">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div>
            <div className="mb-1 text-xs text-muted-foreground">Class</div>
            <Select value={cls} onValueChange={setCls}>
              <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
              <SelectContent>{masterOptions.classes.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <div className="mb-1 text-xs text-muted-foreground">Section</div>
            <Select value={sec} onValueChange={setSec}>
              <SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
              <SelectContent>{masterOptions.sections.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">{cls}-{sec} · Curriculum Coverage</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead><TableHead>Required</TableHead><TableHead>Allocated</TableHead>
                <TableHead>Remaining</TableHead><TableHead>Teacher</TableHead><TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.subject}>
                  <TableCell className="font-medium">{r.subject}</TableCell>
                  <TableCell>{r.required}</TableCell>
                  <TableCell>{r.allocated}</TableCell>
                  <TableCell className={r.remaining < 0 ? "font-semibold text-destructive" : ""}>{r.remaining}</TableCell>
                  <TableCell>{r.teacher}</TableCell>
                  <TableCell><Badge variant={r.status === "Complete" ? "default" : r.status === "Conflict" ? "destructive" : "secondary"}>{r.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
