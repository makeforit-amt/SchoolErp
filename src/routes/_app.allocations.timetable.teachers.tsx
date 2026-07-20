import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Search } from "lucide-react";
import { teacherRepo, allocationRepo } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/allocations/timetable/teachers")({
  head: () => ({ meta: [{ title: "Teacher Timetables — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: TeacherTimetableView,
});

function TeacherTimetableView() {
  const teachers = teacherRepo.useAll();
  const allocations = allocationRepo.useAll();
  const [q, setQ] = useState("");

  const filtered = teachers.filter((t) =>
    !q.trim() || t.name.toLowerCase().includes(q.toLowerCase()) || t.department.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/allocations"><ArrowLeft className="mr-1 h-4 w-4" /> Allocation Center</Link>
      </Button>
      <PageHeader title="Teacher-Centric Timetable" description="Every teacher · allocated periods · remaining capacity · conflicts." />
      <Card className="mb-4 p-4">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search teacher or department…" className="pl-9" />
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Teacher</TableHead><TableHead>Emp ID</TableHead><TableHead>Department</TableHead>
              <TableHead>Subjects</TableHead><TableHead>Classes</TableHead>
              <TableHead>Allocated</TableHead><TableHead>Max</TableHead><TableHead>Remaining</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((t) => {
              const allocs = allocations.filter((a) => a.teacherId === t.id);
              const allocated = allocs.reduce((s, a) => s + a.periodsPerWeek, 0);
              const max = 32;
              const remaining = Math.max(0, max - allocated);
              return (
                <TableRow key={t.id}>
                  <TableCell className="font-medium">{t.name}</TableCell>
                  <TableCell className="font-mono text-xs">{t.employeeId}</TableCell>
                  <TableCell>{t.department}</TableCell>
                  <TableCell className="text-xs">{t.subjects.join(", ")}</TableCell>
                  <TableCell className="text-xs">{t.classes.join(", ")}</TableCell>
                  <TableCell><span className={allocated > max ? "font-semibold text-destructive" : "font-semibold"}>{allocated}</span></TableCell>
                  <TableCell>{max}</TableCell>
                  <TableCell><Badge variant={remaining === 0 ? "secondary" : "outline"}>{remaining} free</Badge></TableCell>
                  <TableCell><Badge variant={t.status === "Active" ? "default" : "secondary"}>{t.status}</Badge></TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
