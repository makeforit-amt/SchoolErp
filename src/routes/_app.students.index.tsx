import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Check, Download, Plus, Search, X } from "lucide-react";
import { studentRepo } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/students/")({
  head: () => ({
    meta: [
      { title: "Students — AVT NOVA" },
      { name: "description", content: "Student master records, admissions and status." },
    ],
  }),
  component: StudentsPage,
});

function StudentsPage() {
  const students = studentRepo.useAll();
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return students;
    return students.filter(
      (r) =>
        r.name.toLowerCase().includes(s) ||
        r.admissionNo.toLowerCase().includes(s) ||
        `${r.className}-${r.section}`.toLowerCase().includes(s) ||
        r.guardianName.toLowerCase().includes(s),
    );
  }, [q, students]);

  function toggleActive(id: string, current: "Active" | "Inactive" | "TC Issued") {
    const next = current === "Active" ? "Inactive" : "Active";
    if (!window.confirm(`Mark student ${next}?`)) return;
    studentRepo.setStatus(id, next);
    toast.success(`Student marked ${next}`);
  }

  return (
    <div>
      <PageHeader
        title="Students"
        description={`${students.length} records across all classes.`}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("Export queued (CSV)")}>
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
            <Button asChild size="sm">
              <Link to="/students/new"><Plus className="mr-2 h-4 w-4" /> Add Student</Link>
            </Button>
          </>
        }
      />

      <Card className="p-4">
        <div className="mb-4 flex items-center gap-2">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, admission #, class…"
              className="pl-8"
            />
          </div>
          <p className="ml-auto text-xs text-muted-foreground">
            Showing {filtered.length} of {students.length}
          </p>
        </div>

        <div className="overflow-x-auto rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Admission #</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Guardian</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Fees</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.slice(0, 30).map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">{s.admissionNo}</TableCell>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell>
                    {s.className}-{s.section}
                  </TableCell>
                  <TableCell>{s.guardianName}</TableCell>
                  <TableCell className="font-mono text-xs">{s.phone}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        s.feeStatus === "Paid"
                          ? "default"
                          : s.feeStatus === "Partial"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {s.feeStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <button
                      onClick={() => toggleActive(s.id, s.status)}
                      className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs hover:bg-accent"
                      title={s.status === "Active" ? "Click to mark Inactive" : "Click to mark Active"}
                    >
                      {s.status === "Active" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <X className="h-3.5 w-3.5 text-destructive" />}
                      {s.status}
                    </button>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="sm">
                      <Link to="/students/$id" params={{ id: s.id }}>
                        View
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {filtered.length > 30 ? (
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Showing first 30 rows · pagination coming with backend integration
          </p>
        ) : null}
      </Card>
    </div>
  );
}
