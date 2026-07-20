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
import { employeeRepo } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/employees")({
  head: () => ({ meta: [{ title: "Employees — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: EmployeesPage,
});

function EmployeesPage() {
  const employees = employeeRepo.useAll();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("");
  const cats = Array.from(new Set(employees.map((e) => e.category)));
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return employees.filter(
      (e) =>
        (!cat || e.category === cat) &&
        (!s || e.name.toLowerCase().includes(s) || e.employeeId.toLowerCase().includes(s) || e.department.toLowerCase().includes(s)),
    );
  }, [q, cat, employees]);

  function toggle(id: string, active: boolean) {
    if (!window.confirm(active ? "Mark employee Inactive?" : "Mark employee Active?")) return;
    employeeRepo.setStatus(id, active ? "Inactive" : "Active");
    toast.success(`Employee ${active ? "inactivated" : "activated"}`);
  }

  return (
    <div>
      <PageHeader
        title="Employees"
        description={`${employees.length} employees across teaching, administrative, transport and support roles.`}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("Export queued")}><Download className="h-4 w-4" /> Export</Button>
            <Button asChild size="sm"><Link to="/employees/new"><Plus className="h-4 w-4" /> Add Employee</Link></Button>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, ID, department…" className="pl-9" />
        </div>
        <div className="flex flex-wrap gap-1">
          <Button variant={cat === "" ? "default" : "outline"} size="sm" onClick={() => setCat("")}>All</Button>
          {cats.map((c) => (
            <Button key={c} variant={cat === c ? "default" : "outline"} size="sm" onClick={() => setCat(c)}>{c}</Button>
          ))}
        </div>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Emp ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Designation</TableHead>
              <TableHead>Shift</TableHead>
              <TableHead>Attendance</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.slice(0, 60).map((e) => (
              <TableRow key={e.id}>
                <TableCell className="font-mono text-xs">{e.employeeId}</TableCell>
                <TableCell className="font-medium">{e.name}</TableCell>
                <TableCell><Badge variant="outline">{e.category}</Badge></TableCell>
                <TableCell>{e.department}</TableCell>
                <TableCell>{e.designation}</TableCell>
                <TableCell>{e.shift}</TableCell>
                <TableCell>{e.attendancePct}%</TableCell>
                <TableCell>
                  <button onClick={() => toggle(e.id, e.status === "Active")} className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs hover:bg-accent">
                    {e.status === "Active" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <X className="h-3.5 w-3.5 text-destructive" />} {e.status}
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
