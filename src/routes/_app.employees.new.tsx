import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { employeeRepo, masterOptions, type NewEmployeeInput } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/employees/new")({
  head: () => ({ meta: [{ title: "Add Employee — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: AddEmployeePage,
});

function AddEmployeePage() {
  const navigate = useNavigate();
  const [f, setF] = useState<Partial<NewEmployeeInput>>({
    createLogin: false,
    school: masterOptions.schools[0],
    branch: masterOptions.branches[0],
    department: "Administration",
    designation: "Executive",
    category: "Admin",
    shift: "General",
    gender: "Male",
    bloodGroup: "O+",
    joiningDate: new Date().toISOString().slice(0, 10),
    qualifications: [{ qualification: "" }],
    experience: [{ organization: "" }],
  });
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof NewEmployeeInput>(k: K, v: NewEmployeeInput[K]) => setF((s) => ({ ...s, [k]: v }));

  async function onSave() {
    if (!f.firstName || !f.lastName) { toast.error("Name is required"); return; }
    if (!f.personalMobile) { toast.error("Personal mobile is required"); return; }
    if (!f.personalEmail) { toast.error("Personal email is required"); return; }
    setSaving(true);
    try {
      const e = employeeRepo.create(f as NewEmployeeInput);
      toast.success(`Employee ${e.name} created · ${e.employeeId}`);
      navigate({ to: "/employees" });
    } finally { setSaving(false); }
  }

  const qs = f.qualifications ?? [];
  const exp = f.experience ?? [];

  return (
    <div className="pb-24">
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/employees"><ArrowLeft className="mr-1 h-4 w-4" /> Employees</Link>
      </Button>
      <PageHeader
        title="Add Employee"
        description="Onboard an employee — identity, employment, qualification, experience, address, bank, payroll and documents."
        actions={<Button onClick={onSave} disabled={saving}>{saving ? "Saving…" : "Save Employee"}</Button>}
      />

      <div className="grid gap-4">
        <Card>
          <CardHeader><CardTitle className="text-base">Identity</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <div><Label className="text-xs">Employee ID</Label><Input placeholder="Auto" value={f.employeeId ?? ""} onChange={(e) => set("employeeId", e.target.value)} /></div>
            <div><Label className="text-xs">Salutation</Label><Input value={f.salutation ?? ""} onChange={(e) => set("salutation", e.target.value)} /></div>
            <div><Label className="text-xs">First Name *</Label><Input value={f.firstName ?? ""} onChange={(e) => set("firstName", e.target.value)} /></div>
            <div><Label className="text-xs">Last Name *</Label><Input value={f.lastName ?? ""} onChange={(e) => set("lastName", e.target.value)} /></div>
            <div><Label className="text-xs">DOB</Label><Input type="date" value={f.dob ?? ""} onChange={(e) => set("dob", e.target.value)} /></div>
            <div>
              <Label className="text-xs">Gender</Label>
              <Select value={f.gender} onValueChange={(v) => set("gender", v as "Male" | "Female")}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem></SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Blood Group</Label>
              <Select value={f.bloodGroup} onValueChange={(v) => set("bloodGroup", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.bloodGroups.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Marital Status</Label><Input value={f.maritalStatus ?? ""} onChange={(e) => set("maritalStatus", e.target.value)} /></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Login Account</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <label className="flex items-center gap-2 pt-6 text-sm sm:col-span-4"><Checkbox checked={f.createLogin} onCheckedChange={(v) => set("createLogin", Boolean(v))} /> Create login for this employee</label>
            {f.createLogin ? (<>
              <div><Label className="text-xs">Username</Label><Input value={f.username ?? ""} onChange={(e) => set("username", e.target.value)} /></div>
              <div><Label className="text-xs">Login Email</Label><Input value={f.loginEmail ?? ""} onChange={(e) => set("loginEmail", e.target.value)} /></div>
              <div><Label className="text-xs">Temporary Password</Label><Input type="password" value={f.tempPassword ?? ""} onChange={(e) => set("tempPassword", e.target.value)} /></div>
              <label className="flex items-center gap-2 pt-6 text-sm"><Checkbox checked={f.forcePasswordChange} onCheckedChange={(v) => set("forcePasswordChange", Boolean(v))} /> Force password change</label>
              <label className="flex items-center gap-2 text-sm"><Checkbox checked={f.sendCredentials} onCheckedChange={(v) => set("sendCredentials", Boolean(v))} /> Send credentials via email/SMS</label>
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
            <div><Label className="text-xs">Designation</Label><Input value={f.designation ?? ""} onChange={(e) => set("designation", e.target.value)} /></div>
            <div><Label className="text-xs">Category</Label>
              <Select value={f.category} onValueChange={(v) => set("category", v as NewEmployeeInput["category"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.categories.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs">Employment Type</Label><Input value={f.employmentType ?? ""} onChange={(e) => set("employmentType", e.target.value)} /></div>
            <div><Label className="text-xs">Joining Date</Label><Input type="date" value={f.joiningDate} onChange={(e) => set("joiningDate", e.target.value)} /></div>
            <div><Label className="text-xs">Reporting Manager</Label><Input value={f.reportingManager ?? ""} onChange={(e) => set("reportingManager", e.target.value)} /></div>
            <div><Label className="text-xs">Shift</Label>
              <Select value={f.shift} onValueChange={(v) => set("shift", v as NewEmployeeInput["shift"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.shifts.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Contact</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <div><Label className="text-xs">Personal Mobile *</Label><Input value={f.personalMobile ?? ""} onChange={(e) => set("personalMobile", e.target.value)} /></div>
            <div><Label className="text-xs">Official Mobile</Label><Input value={f.officialMobile ?? ""} onChange={(e) => set("officialMobile", e.target.value)} /></div>
            <div><Label className="text-xs">Personal Email *</Label><Input value={f.personalEmail ?? ""} onChange={(e) => set("personalEmail", e.target.value)} /></div>
            <div><Label className="text-xs">Official Email</Label><Input value={f.officialEmail ?? ""} onChange={(e) => set("officialEmail", e.target.value)} /></div>
            <div><Label className="text-xs">Emergency Contact</Label><Input value={f.emergencyContact ?? ""} onChange={(e) => set("emergencyContact", e.target.value)} /></div>
            <div className="sm:col-span-2"><Label className="text-xs">Current Address</Label><Textarea rows={2} value={f.currentAddress ?? ""} onChange={(e) => set("currentAddress", e.target.value)} /></div>
            <div className="sm:col-span-2"><Label className="text-xs">Permanent Address</Label><Textarea rows={2} value={f.permanentAddress ?? ""} onChange={(e) => set("permanentAddress", e.target.value)} /></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Qualifications</CardTitle>
              <Button size="sm" variant="outline" onClick={() => set("qualifications", [...qs, { qualification: "" }])}><Plus className="h-4 w-4" /> Add</Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Qualification</TableHead><TableHead>Degree</TableHead><TableHead>Institution</TableHead><TableHead>Year</TableHead><TableHead>%</TableHead><TableHead></TableHead></TableRow></TableHeader>
              <TableBody>
                {qs.map((q, i) => (
                  <TableRow key={i}>
                    <TableCell><Input className="h-8" value={q.qualification} onChange={(e) => set("qualifications", qs.map((r, ix) => ix === i ? { ...r, qualification: e.target.value } : r))} /></TableCell>
                    <TableCell><Input className="h-8" value={q.degree ?? ""} onChange={(e) => set("qualifications", qs.map((r, ix) => ix === i ? { ...r, degree: e.target.value } : r))} /></TableCell>
                    <TableCell><Input className="h-8" value={q.institution ?? ""} onChange={(e) => set("qualifications", qs.map((r, ix) => ix === i ? { ...r, institution: e.target.value } : r))} /></TableCell>
                    <TableCell><Input className="h-8 w-24" value={q.year ?? ""} onChange={(e) => set("qualifications", qs.map((r, ix) => ix === i ? { ...r, year: e.target.value } : r))} /></TableCell>
                    <TableCell><Input className="h-8 w-20" value={q.percentage ?? ""} onChange={(e) => set("qualifications", qs.map((r, ix) => ix === i ? { ...r, percentage: e.target.value } : r))} /></TableCell>
                    <TableCell><Button size="sm" variant="ghost" onClick={() => set("qualifications", qs.filter((_, ix) => ix !== i))}><Trash2 className="h-4 w-4" /></Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Experience</CardTitle>
              <Button size="sm" variant="outline" onClick={() => set("experience", [...exp, { organization: "" }])}><Plus className="h-4 w-4" /> Add</Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Organization</TableHead><TableHead>Designation</TableHead><TableHead>From</TableHead><TableHead>To</TableHead><TableHead>Years</TableHead><TableHead></TableHead></TableRow></TableHeader>
              <TableBody>
                {exp.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell><Input className="h-8" value={r.organization} onChange={(e) => set("experience", exp.map((x, ix) => ix === i ? { ...x, organization: e.target.value } : x))} /></TableCell>
                    <TableCell><Input className="h-8" value={r.designation ?? ""} onChange={(e) => set("experience", exp.map((x, ix) => ix === i ? { ...x, designation: e.target.value } : x))} /></TableCell>
                    <TableCell><Input className="h-8" type="date" value={r.from ?? ""} onChange={(e) => set("experience", exp.map((x, ix) => ix === i ? { ...x, from: e.target.value } : x))} /></TableCell>
                    <TableCell><Input className="h-8" type="date" value={r.to ?? ""} onChange={(e) => set("experience", exp.map((x, ix) => ix === i ? { ...x, to: e.target.value } : x))} /></TableCell>
                    <TableCell><Input className="h-8 w-20" value={r.years ?? ""} onChange={(e) => set("experience", exp.map((x, ix) => ix === i ? { ...x, years: e.target.value } : x))} /></TableCell>
                    <TableCell><Button size="sm" variant="ghost" onClick={() => set("experience", exp.filter((_, ix) => ix !== i))}><Trash2 className="h-4 w-4" /></Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">ID · Bank · Payroll</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <div><Label className="text-xs">Aadhaar</Label><Input value={f.aadhaar ?? ""} onChange={(e) => set("aadhaar", e.target.value)} /></div>
            <div><Label className="text-xs">PAN</Label><Input value={f.pan ?? ""} onChange={(e) => set("pan", e.target.value)} /></div>
            <div><Label className="text-xs">Account Holder</Label><Input value={f.bankAccountHolder ?? ""} onChange={(e) => set("bankAccountHolder", e.target.value)} /></div>
            <div><Label className="text-xs">Bank</Label><Input value={f.bankName ?? ""} onChange={(e) => set("bankName", e.target.value)} /></div>
            <div><Label className="text-xs">Account #</Label><Input value={f.bankAccountNumber ?? ""} onChange={(e) => set("bankAccountNumber", e.target.value)} /></div>
            <div><Label className="text-xs">IFSC</Label><Input value={f.ifsc ?? ""} onChange={(e) => set("ifsc", e.target.value)} /></div>
            <div><Label className="text-xs">UPI ID</Label><Input value={f.upiId ?? ""} onChange={(e) => set("upiId", e.target.value)} /></div>
            <div><Label className="text-xs">Basic Salary</Label><Input type="number" value={f.basic ?? 0} onChange={(e) => set("basic", Number(e.target.value) || 0)} /></div>
            <div><Label className="text-xs">HRA</Label><Input type="number" value={f.hra ?? 0} onChange={(e) => set("hra", Number(e.target.value) || 0)} /></div>
            <div><Label className="text-xs">DA</Label><Input type="number" value={f.da ?? 0} onChange={(e) => set("da", Number(e.target.value) || 0)} /></div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
