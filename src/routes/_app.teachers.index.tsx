import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, Search, Plus, Download, X } from "lucide-react";
import { teacherRepo } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/teachers/")({
  head: () => ({
    meta: [{ title: "Teachers — AVT NOVA" }, { name: "robots", content: "noindex" }],
  }),
  component: TeachersPage,
});

function TeachersPage() {
  const teachers = teacherRepo.useAll();
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return teachers;
    return teachers.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        t.department.toLowerCase().includes(s) ||
        t.employeeId.toLowerCase().includes(s) ||
        t.subjects.join(",").toLowerCase().includes(s),
    );
  }, [q, teachers]);

  function toggle(id: string, active: boolean) {
    if (!window.confirm(active ? "Mark teacher Inactive?" : "Mark teacher Active?")) return;
    teacherRepo.setStatus(id, active ? "Inactive" : "Active");
    toast.success(`Teacher ${active ? "inactivated" : "activated"}`);
  }

  return (
    <div>
      <PageHeader
        title="Teachers"
        description={`${teachers.length} teachers · ${teachers.filter((t) => t.isClassTeacher).length} class teachers.`}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("Export queued")}><Download className="h-4 w-4" /> Export</Button>
            <Button asChild size="sm"><Link to="/teachers/new"><Plus className="h-4 w-4" /> Add Teacher</Link></Button>
          </>
        }
      />

      <div className="mb-4 flex items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search teacher, department, subject…" className="pl-9" />
        </div>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Emp ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Designation</TableHead>
              <TableHead>Subjects</TableHead>
              <TableHead>Classes</TableHead>
              <TableHead>Workload</TableHead>
              <TableHead>Attendance</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-mono text-xs">{t.employeeId}</TableCell>
                <TableCell className="font-medium">
                  {t.name}
                  {t.isClassTeacher ? (
                    <Badge variant="outline" className="ml-2 text-[10px]">CT · {t.classTeacherOf}</Badge>
                  ) : null}
                </TableCell>
                <TableCell>{t.department}</TableCell>
                <TableCell>{t.designation}</TableCell>
                <TableCell className="text-xs">{t.subjects.join(", ")}</TableCell>
                <TableCell className="text-xs">{t.classes.join(", ")}</TableCell>
                <TableCell>{t.workloadPerWeek}/wk</TableCell>
                <TableCell>{t.attendancePct}%</TableCell>
                <TableCell>
                  <button onClick={() => toggle(t.id, t.status === "Active")} className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs hover:bg-accent">
                    {t.status === "Active" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <X className="h-3.5 w-3.5 text-destructive" />} {t.status}
                  </button>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link to="/teachers/$id" params={{ id: t.id }}>View</Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
