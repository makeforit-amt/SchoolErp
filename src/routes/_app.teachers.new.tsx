import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { teacherRepo, masterOptions, type NewTeacherInput, type TeacherAllocation } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/teachers/new")({
  head: () => ({ meta: [{ title: "Add Teacher — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: AddTeacherPage,
});

type AllocRow = Omit<TeacherAllocation, "id" | "teacherId">;

function AddTeacherPage() {
  const navigate = useNavigate();
  const [f, setF] = useState<Partial<NewTeacherInput>>({
    academicYear: "2026-27",
    school: masterOptions.schools[0],
    branch: masterOptions.branches[0],
    board: "CBSE",
    department: "Mathematics",
    designation: "TGT",
    gender: "Female",
    bloodGroup: "O+",
    createLogin: true,
    maxPeriodsPerDay: 6,
    maxPeriodsPerWeek: 32,
    minFreePeriods: 4,
    isClassTeacher: false,
    experienceYears: 0,
    joiningDate: new Date().toISOString().slice(0, 10),
  });
  const [allocations, setAllocations] = useState<AllocRow[]>([
    { className: "VI", section: "A", subject: "Mathematics", periodsPerWeek: 6, priority: "High" },
  ]);
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof NewTeacherInput>(k: K, v: NewTeacherInput[K]) => setF((s) => ({ ...s, [k]: v }));

  function addAlloc() {
    setAllocations((a) => [...a, { className: "VI", section: "A", subject: masterOptions.subjects[0], periodsPerWeek: 5, priority: "Normal" }]);
  }
  function delAlloc(i: number) { setAllocations((a) => a.filter((_, ix) => ix !== i)); }
  function updateAlloc(i: number, patch: Partial<AllocRow>) {
    setAllocations((a) => a.map((r, ix) => (ix === i ? { ...r, ...patch } : r)));
  }

  function validate(): string | null {
    if (!f.name) return "Enter teacher name";
    if (!f.mobile) return "Mobile is required";
    if (!f.email) return "Email is required";
    // duplicate allocation detection
    const seen = new Set<string>();
    for (const a of allocations) {
      const k = `${a.className}-${a.section}-${a.subject}`;
      if (seen.has(k)) return `Duplicate allocation: ${k}`;
      seen.add(k);
    }
    const total = allocations.reduce((s, a) => s + a.periodsPerWeek, 0);
    if (total > (f.maxPeriodsPerWeek ?? 32)) return `Workload ${total} exceeds max ${f.maxPeriodsPerWeek}`;
    return null;
  }

  async function onSave() {
    const err = validate();
    if (err) { toast.error(err); return; }
    setSaving(true);
    try {
      const t = teacherRepo.create({ ...(f as NewTeacherInput), allocations });
      toast.success(`Teacher ${t.name} created · ${t.employeeId}`);
      navigate({ to: "/teachers/$id", params: { id: t.id } });
    } finally { setSaving(false); }
  }

  const totalPeriods = allocations.reduce((s, a) => s + a.periodsPerWeek, 0);

  return (
    <div className="pb-24">
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/teachers"><ArrowLeft className="mr-1 h-4 w-4" /> Teachers</Link>
      </Button>
      <PageHeader
        title="Add Teacher"
        description="Create teacher profile, login account and class-subject-section allocations. Allocations drive the timetable, workload and attendance rights."
        actions={<Button onClick={onSave} disabled={saving}>{saving ? "Saving…" : "Save Teacher"}</Button>}
      />

      <div className="grid gap-4">
        <Card>
          <CardHeader><CardTitle className="text-base">Identity & Login</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <div><Label className="text-xs">Employee ID</Label><Input placeholder="Auto" value={f.employeeId ?? ""} onChange={(e) => set("employeeId", e.target.value)} /></div>
            <div><Label className="text-xs">Teacher Code</Label><Input value={f.teacherCode ?? ""} onChange={(e) => set("teacherCode", e.target.value)} /></div>
            <div><Label className="text-xs">Full Name *</Label><Input value={f.name ?? ""} onChange={(e) => set("name", e.target.value)} /></div>
            <div>
              <Label className="text-xs">Gender</Label>
              <Select value={f.gender} onValueChange={(v) => set("gender", v as "Male" | "Female")}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem></SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">DOB</Label><Input type="date" value={f.dob ?? ""} onChange={(e) => set("dob", e.target.value)} /></div>
            <div>
              <Label className="text-xs">Blood Group</Label>
              <Select value={f.bloodGroup} onValueChange={(v) => set("bloodGroup", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.bloodGroups.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Mobile *</Label><Input value={f.mobile ?? ""} onChange={(e) => set("mobile", e.target.value)} /></div>
            <div><Label className="text-xs">Email *</Label><Input type="email" value={f.email ?? ""} onChange={(e) => set("email", e.target.value)} /></div>
            <label className="flex items-center gap-2 pt-6 text-sm sm:col-span-2"><Checkbox checked={f.createLogin} onCheckedChange={(v) => set("createLogin", Boolean(v))} /> Create login account</label>
            {f.createLogin ? (<>
              <div><Label className="text-xs">Username</Label><Input value={f.username ?? ""} onChange={(e) => set("username", e.target.value)} /></div>
              <div><Label className="text-xs">User ID</Label><Input value={f.userId ?? ""} onChange={(e) => set("userId", e.target.value)} /></div>
            </>) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Employment</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <div><Label className="text-xs">School</Label>
              <Select value={f.school} onValueChange={(v) => set("school", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.schools.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Branch</Label>
              <Select value={f.branch} onValueChange={(v) => set("branch", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.branches.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Department</Label>
              <Select value={f.department} onValueChange={(v) => set("department", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.departments.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Designation</Label>
              <Select value={f.designation} onValueChange={(v) => set("designation", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.designations.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Joining Date</Label><Input type="date" value={f.joiningDate} onChange={(e) => set("joiningDate", e.target.value)} /></div>
            <div><Label className="text-xs">Qualification</Label><Input value={f.qualification ?? ""} onChange={(e) => set("qualification", e.target.value)} /></div>
            <div><Label className="text-xs">Experience (yrs)</Label><Input type="number" value={f.experienceYears ?? 0} onChange={(e) => set("experienceYears", Number(e.target.value) || 0)} /></div>
            <div><Label className="text-xs">Address</Label><Input value={f.address ?? ""} onChange={(e) => set("address", e.target.value)} /></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Workload Rules</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <div><Label className="text-xs">Max Periods/Day</Label><Input type="number" value={f.maxPeriodsPerDay} onChange={(e) => set("maxPeriodsPerDay", Number(e.target.value) || 0)} /></div>
            <div><Label className="text-xs">Max Periods/Week</Label><Input type="number" value={f.maxPeriodsPerWeek} onChange={(e) => set("maxPeriodsPerWeek", Number(e.target.value) || 0)} /></div>
            <div><Label className="text-xs">Min Free Periods</Label><Input type="number" value={f.minFreePeriods} onChange={(e) => set("minFreePeriods", Number(e.target.value) || 0)} /></div>
            <label className="flex items-center gap-2 pt-6 text-sm"><Checkbox checked={f.isClassTeacher} onCheckedChange={(v) => set("isClassTeacher", Boolean(v))} /> Is Class Teacher</label>
            {f.isClassTeacher ? <div><Label className="text-xs">Class Teacher Of</Label><Input value={f.classTeacherOf ?? ""} onChange={(e) => set("classTeacherOf", e.target.value)} placeholder="e.g. VI-A" /></div> : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Class · Section · Subject Allocations</CardTitle>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Total: <span className={totalPeriods > (f.maxPeriodsPerWeek ?? 32) ? "font-semibold text-destructive" : "font-semibold"}>{totalPeriods}</span> / {f.maxPeriodsPerWeek} periods</span>
                <Button size="sm" variant="outline" onClick={addAlloc}><Plus className="h-4 w-4" /> Add</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class</TableHead><TableHead>Section</TableHead><TableHead>Subject</TableHead>
                  <TableHead>Periods/Week</TableHead><TableHead>Priority</TableHead><TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allocations.map((a, i) => (
                  <TableRow key={i}>
                    <TableCell>
                      <Select value={a.className} onValueChange={(v) => updateAlloc(i, { className: v })}>
                        <SelectTrigger className="h-8 w-24"><SelectValue /></SelectTrigger>
                        <SelectContent>{masterOptions.classes.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select value={a.section} onValueChange={(v) => updateAlloc(i, { section: v })}>
                        <SelectTrigger className="h-8 w-20"><SelectValue /></SelectTrigger>
                        <SelectContent>{masterOptions.sections.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select value={a.subject} onValueChange={(v) => updateAlloc(i, { subject: v })}>
                        <SelectTrigger className="h-8 w-48"><SelectValue /></SelectTrigger>
                        <SelectContent>{masterOptions.subjects.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell><Input type="number" className="h-8 w-20" value={a.periodsPerWeek} onChange={(e) => updateAlloc(i, { periodsPerWeek: Number(e.target.value) || 0 })} /></TableCell>
                    <TableCell>
                      <Select value={a.priority} onValueChange={(v) => updateAlloc(i, { priority: v as AllocRow["priority"] })}>
                        <SelectTrigger className="h-8 w-24"><SelectValue /></SelectTrigger>
                        <SelectContent><SelectItem value="High">High</SelectItem><SelectItem value="Normal">Normal</SelectItem><SelectItem value="Low">Low</SelectItem></SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-right"><Button size="sm" variant="ghost" onClick={() => delAlloc(i)}><Trash2 className="h-4 w-4" /></Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
