import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Check, Search, Plus, Download, X, Trash2 } from "lucide-react";
import { employeeRepo } from "@/lib/erp-store";
import type { Employee, Gender } from "@/lib/erp-data";

export const Route = createFileRoute("/_app/employees/")({
  head: () => ({ meta: [{ title: "Employees — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: EmployeesPage,
});

type Mode = "new" | "existing";
interface Qualification { qualification: string; degree: string; institution: string; passingYear: string; certificate?: string }
interface Experience { organization: string; designation: string; fromDate: string; toDate: string; certificate?: string }
interface DocumentRow { name: string; file?: string }

interface EmployeeForm {
  mode: Mode;
  employeeId: string; firstName: string; middleName: string; lastName: string;
  gender: string; dob: string; mobile: string; email: string; profilePhoto?: string;
  school: string; branch: string; department: string; designation: string;
  employeeType: string; employmentType: string; joiningDate: string;
  userId: string; password: string; confirmPassword: string;
  address: string; city: string; district: string; state: string; country: string; pin: string;
  qualifications: Qualification[]; experiences: Experience[]; documents: DocumentRow[];
  status: "Active" | "Inactive";
}

const emptyQ = (): Qualification => ({ qualification: "", degree: "", institution: "", passingYear: "" });
const emptyX = (): Experience => ({ organization: "", designation: "", fromDate: "", toDate: "" });
const emptyD = (): DocumentRow => ({ name: "" });
const genId = () => "EMP" + Math.floor(100000 + Math.random() * 900000);

/** Maps the form's free-text Employee Type onto the Employee.category union. */
function categoryFor(employeeType: string): Employee["category"] {
  const known: Employee["category"][] = [
    "Teaching",
    "Non-Teaching",
    "Admin",
    "Accounts",
    "Transport",
    "Library",
    "Support",
  ];
  return known.find((c) => c.toLowerCase() === employeeType.trim().toLowerCase()) ?? "Non-Teaching";
}

const emptyForm = (mode: Mode = "new"): EmployeeForm => ({
  mode, employeeId: mode === "new" ? genId() : "",
  firstName: "", middleName: "", lastName: "", gender: "", dob: "", mobile: "", email: "",
  school: "", branch: "", department: "", designation: "", employeeType: "", employmentType: "", joiningDate: "",
  userId: "", password: "", confirmPassword: "",
  address: "", city: "", district: "", state: "", country: "", pin: "",
  qualifications: [emptyQ()], experiences: [emptyX()], documents: [emptyD()], status: "Active",
});

function EmployeesPage() {
  const employees = employeeRepo.useAll();
  const [q, setQ] = useState(""); const [cat, setCat] = useState(""); const [open, setOpen] = useState(false);
  const cats = Array.from(new Set(employees.map((e) => e.category)));
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return employees.filter((e) =>
      (!cat || e.category === cat) &&
      (!s || e.name.toLowerCase().includes(s) || e.employeeId.toLowerCase().includes(s) || e.department.toLowerCase().includes(s)));
  }, [q, cat, employees]);

  function toggle(id: string, active: boolean) {
    if (!window.confirm(active ? "Mark employee Inactive?" : "Mark employee Active?")) return;
    employeeRepo.setStatus(id, active ? "Inactive" : "Active");
    toast.success(`Employee ${active ? "inactivated" : "activated"}`);
  }

  return (
    <div className="space-y-4">
      <PageHeader title="Employees" actions={
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => toast.success("Export queued")}><Download className="mr-2 h-4 w-4" /> Export</Button>
          <Button onClick={() => setOpen(true)}><Plus className="mr-2 h-4 w-4" /> Add Employee</Button>
        </div>
      } />

      <Card className="p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, ID, department…" className="pl-9" />
          </div>
          <div className="flex flex-wrap gap-1">
            <Badge variant={cat === "" ? "default" : "outline"} className="cursor-pointer" onClick={() => setCat("")}>All</Badge>
            {cats.map((c) => (
              <Badge key={c} variant={cat === c ? "default" : "outline"} className="cursor-pointer" onClick={() => setCat(c)}>{c}</Badge>
            ))}
          </div>
        </div>
      </Card>

      <Card className="p-0">
        <Table>
          <TableHeader><TableRow>
            <TableHead>Emp ID</TableHead><TableHead>Name</TableHead><TableHead>Category</TableHead>
            <TableHead>Department</TableHead><TableHead>Designation</TableHead><TableHead>Shift</TableHead>
            <TableHead>Attendance</TableHead><TableHead>Status</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {filtered.slice(0, 60).map((e) => (
              <TableRow key={e.id}>
                <TableCell>{e.employeeId}</TableCell><TableCell>{e.name}</TableCell><TableCell>{e.category}</TableCell>
                <TableCell>{e.department}</TableCell><TableCell>{e.designation}</TableCell><TableCell>{e.shift}</TableCell>
                <TableCell>{e.attendancePct}%</TableCell>
                <TableCell>
                  <button onClick={() => toggle(e.id, e.status === "Active")} className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs hover:bg-accent">
                    {e.status === "Active" ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />} {e.status}
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <AddEmployeeDialog open={open} onOpenChange={setOpen} existing={employees} />
    </div>
  );
}

function AddEmployeeDialog({ open, onOpenChange, existing }: {
  open: boolean; onOpenChange: (v: boolean) => void;
  existing: Array<{ employeeId: string; userId?: string }>;
}) {
  const [form, setForm] = useState<EmployeeForm>(() => emptyForm("new"));
  const reset = (mode: Mode = form.mode) => setForm(emptyForm(mode));
  const setField = <K extends keyof EmployeeForm>(k: K, v: EmployeeForm[K]) => setForm((f) => ({ ...f, [k]: v }));
  const setMode = (mode: Mode) => setForm((f) => ({ ...f, mode, employeeId: mode === "new" ? genId() : "" }));

  function validate(): string | null {
    if (!form.employeeId.trim()) return "Employee ID is required.";
    if (!form.firstName.trim()) return "First Name is required.";
    if (!form.lastName.trim()) return "Last Name is required.";
    if (!form.gender) return "Please select Gender.";
    if (!form.dob) return "Date of Birth is required.";
    if (!/^\d{10}$/.test(form.mobile)) return "Enter a valid Mobile Number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Enter a valid Email Address.";
    if (!form.department) return "Please select Department.";
    if (!form.designation) return "Please select Designation.";
    if (!form.joiningDate) return "Please select Joining Date.";
    if (!form.userId.trim()) return "User ID is required.";
    if (!form.password) return "Password is required.";
    if (form.password !== form.confirmPassword) return "Passwords do not match.";
    if (existing.some((e) => e.employeeId === form.employeeId)) return "Employee ID already exists.";
    if (existing.some((e) => e.userId === form.userId)) return "User ID already exists.";
    return null;
  }

  function save(addAnother = false) {
    const err = validate();
    if (err) {
      toast.error(err);
      return;
    }

    // Previously: `(employeeRepo as unknown as { add?: ... }).add?.(form)`.
    // employeeRepo has no `add()`, so the cast silenced the type error, `?.`
    // swallowed the missing method, and every record was discarded while the
    // user was told "Employee saved". Call the real `create()` instead.
    try {
      const created = employeeRepo.create({
        employeeId: form.employeeId.trim(),
        firstName: form.firstName.trim(),
        middleName: form.middleName.trim() || undefined,
        lastName: form.lastName.trim(),
        dob: form.dob,
        gender: form.gender as Gender,
        bloodGroup: "",
        // The temp password is deliberately NOT passed through — it must never
        // be persisted into client-side store state.
        createLogin: Boolean(form.userId.trim()),
        userId: form.userId.trim() || undefined,
        school: form.school,
        branch: form.branch,
        department: form.department,
        designation: form.designation,
        category: categoryFor(form.employeeType),
        employmentType: form.employmentType || undefined,
        joiningDate: form.joiningDate,
        shift: "General",
        personalMobile: form.mobile.trim(),
        personalEmail: form.email.trim(),
        currentAddress:
          [form.address, form.city, form.district, form.state, form.pin]
            .filter(Boolean)
            .join(", ") || undefined,
        qualifications: form.qualifications
          .filter((q) => q.degree.trim() || q.institution.trim())
          .map((q) => ({
            qualification: q.qualification,
            degree: q.degree,
            institution: q.institution,
            year: q.passingYear,
          })),
        experience: form.experiences
          .filter((x) => x.organization.trim() || x.designation.trim())
          .map((x) => ({
            organization: x.organization,
            designation: x.designation,
            from: x.fromDate,
            to: x.toDate,
          })),
      });
      toast.success(`Employee ${created.name} saved · ${created.employeeId}`);
      if (addAnother) reset("new");
      else {
        onOpenChange(false);
        reset("new");
      }
    } catch (e) {
      toast.error(`Save failed: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Employee</DialogTitle>
          <DialogDescription>Fields marked * are mandatory.</DialogDescription>
        </DialogHeader>

        <Section title="Employee Mode">
          <RadioGroup value={form.mode} onValueChange={(v) => setMode(v as Mode)} className="flex gap-6">
            <label className="flex items-center gap-2"><RadioGroupItem value="new" /> New Employee (Auto ID)</label>
            <label className="flex items-center gap-2"><RadioGroupItem value="existing" /> Existing Employee (Editable ID)</label>
          </RadioGroup>
        </Section>

        <Section title="Basic Details">
          <Grid>
            <Field label="Employee ID *"><Input value={form.employeeId} readOnly={form.mode === "new"} onChange={(e) => setField("employeeId", e.target.value)} /></Field>
            <Field label="First Name *"><Input value={form.firstName} onChange={(e) => setField("firstName", e.target.value)} /></Field>
            <Field label="Middle Name"><Input value={form.middleName} onChange={(e) => setField("middleName", e.target.value)} /></Field>
            <Field label="Last Name *"><Input value={form.lastName} onChange={(e) => setField("lastName", e.target.value)} /></Field>
            <Field label="Gender *"><SelectField value={form.gender} onValueChange={(v) => setField("gender", v)} options={["Male", "Female", "Other"]} /></Field>
            <Field label="Date of Birth *"><Input type="date" value={form.dob} onChange={(e) => setField("dob", e.target.value)} /></Field>
            <Field label="Mobile Number *"><Input value={form.mobile} onChange={(e) => setField("mobile", e.target.value)} /></Field>
            <Field label="Official Email *"><Input type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} /></Field>
            <Field label="Profile Photo"><Input type="file" accept="image/*" onChange={fileHandler((v) => setField("profilePhoto", v))} /></Field>
          </Grid>
        </Section>

        <Section title="Employment Details">
          <Grid>
            <Field label="School *"><Input value={form.school} onChange={(e) => setField("school", e.target.value)} /></Field>
            <Field label="Branch *"><Input value={form.branch} onChange={(e) => setField("branch", e.target.value)} /></Field>
            <Field label="Department *"><Input value={form.department} onChange={(e) => setField("department", e.target.value)} /></Field>
            <Field label="Designation *"><Input value={form.designation} onChange={(e) => setField("designation", e.target.value)} /></Field>
            <Field label="Employee Type *"><SelectField value={form.employeeType} onValueChange={(v) => setField("employeeType", v)} options={["Teaching", "Non-Teaching", "Admin", "Support"]} /></Field>
            <Field label="Employment Type *"><SelectField value={form.employmentType} onValueChange={(v) => setField("employmentType", v)} options={["Full-Time", "Part-Time", "Contract", "Intern"]} /></Field>
            <Field label="Joining Date *"><Input type="date" value={form.joiningDate} onChange={(e) => setField("joiningDate", e.target.value)} /></Field>
          </Grid>
        </Section>

        <Section title="Login Details">
          <Grid>
            <Field label="User ID *"><Input value={form.userId} onChange={(e) => setField("userId", e.target.value)} /></Field>
            <Field label="Password *"><Input type="password" value={form.password} onChange={(e) => setField("password", e.target.value)} /></Field>
            <Field label="Confirm Password *"><Input type="password" value={form.confirmPassword} onChange={(e) => setField("confirmPassword", e.target.value)} /></Field>
          </Grid>
        </Section>

        <Section title="Address">
          <Grid>
            <Field label="Address *" className="md:col-span-3"><Textarea value={form.address} onChange={(e) => setField("address", e.target.value)} /></Field>
            <Field label="City *"><Input value={form.city} onChange={(e) => setField("city", e.target.value)} /></Field>
            <Field label="District *"><Input value={form.district} onChange={(e) => setField("district", e.target.value)} /></Field>
            <Field label="State *"><Input value={form.state} onChange={(e) => setField("state", e.target.value)} /></Field>
            <Field label="Country *"><Input value={form.country} onChange={(e) => setField("country", e.target.value)} /></Field>
            <Field label="PIN Code *"><Input value={form.pin} onChange={(e) => setField("pin", e.target.value)} /></Field>
          </Grid>
        </Section>

        <Section title="Qualification" action={
          <Button type="button" size="sm" variant="outline" onClick={() => setForm((f) => ({ ...f, qualifications: [...f.qualifications, emptyQ()] }))}>
            <Plus className="mr-1 h-4 w-4" /> Add Qualification
          </Button>
        }>
          <div className="space-y-3">
            {form.qualifications.map((row, i) => (
              <div key={i} className="grid grid-cols-1 gap-2 rounded border p-3 md:grid-cols-6">
                <Input placeholder="Qualification *" value={row.qualification} onChange={(e) => updateRow(setForm, "qualifications", i, { qualification: e.target.value })} />
                <Input placeholder="Degree *" value={row.degree} onChange={(e) => updateRow(setForm, "qualifications", i, { degree: e.target.value })} />
                <Input placeholder="Institution *" value={row.institution} onChange={(e) => updateRow(setForm, "qualifications", i, { institution: e.target.value })} />
                <Input placeholder="Passing Year *" value={row.passingYear} onChange={(e) => updateRow(setForm, "qualifications", i, { passingYear: e.target.value })} />
                <Input type="file" onChange={fileHandler((v) => updateRow(setForm, "qualifications", i, { certificate: v }))} />
                <Button type="button" variant="ghost" size="icon" onClick={() => removeRow(setForm, "qualifications", i)} disabled={form.qualifications.length === 1}><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Experience" action={
          <Button type="button" size="sm" variant="outline" onClick={() => setForm((f) => ({ ...f, experiences: [...f.experiences, emptyX()] }))}>
            <Plus className="mr-1 h-4 w-4" /> Add Experience
          </Button>
        }>
          <div className="space-y-3">
            {form.experiences.map((row, i) => (
              <div key={i} className="grid grid-cols-1 gap-2 rounded border p-3 md:grid-cols-6">
                <Input placeholder="Organization" value={row.organization} onChange={(e) => updateRow(setForm, "experiences", i, { organization: e.target.value })} />
                <Input placeholder="Designation" value={row.designation} onChange={(e) => updateRow(setForm, "experiences", i, { designation: e.target.value })} />
                <Input type="date" value={row.fromDate} onChange={(e) => updateRow(setForm, "experiences", i, { fromDate: e.target.value })} />
                <Input type="date" value={row.toDate} onChange={(e) => updateRow(setForm, "experiences", i, { toDate: e.target.value })} />
                <Input type="file" onChange={fileHandler((v) => updateRow(setForm, "experiences", i, { certificate: v }))} />
                <Button type="button" variant="ghost" size="icon" onClick={() => removeRow(setForm, "experiences", i)} disabled={form.experiences.length === 1}><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Documents" action={
          <Button type="button" size="sm" variant="outline" onClick={() => setForm((f) => ({ ...f, documents: [...f.documents, emptyD()] }))}>
            <Plus className="mr-1 h-4 w-4" /> Add Document
          </Button>
        }>
          <div className="space-y-3">
            {form.documents.map((row, i) => (
              <div key={i} className="grid grid-cols-1 gap-2 rounded border p-3 md:grid-cols-6">
                <div className="md:col-span-2">
                  <SelectField value={row.name} onValueChange={(v) => updateRow(setForm, "documents", i, { name: v })}
                    options={["Profile Photo", "Aadhaar", "Qualification Certificate", "Experience Certificate", "Resume"]} placeholder="Document Type" />
                </div>
                <div className="md:col-span-3"><Input type="file" onChange={fileHandler((v) => updateRow(setForm, "documents", i, { file: v }))} /></div>
                <Button type="button" variant="ghost" size="icon" onClick={() => removeRow(setForm, "documents", i)} disabled={form.documents.length === 1}><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Status">
          <RadioGroup value={form.status} onValueChange={(v) => setField("status", v as "Active" | "Inactive")} className="flex gap-6">
            <label className="flex items-center gap-2"><RadioGroupItem value="Active" /> Active</label>
            <label className="flex items-center gap-2"><RadioGroupItem value="Inactive" /> Inactive</label>
          </RadioGroup>
        </Section>

        <DialogFooter className="flex flex-wrap gap-2">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button variant="outline" onClick={() => reset()}>Reset</Button>
          <Button variant="outline" onClick={() => save(true)}>Save & Add Another</Button>
          <Button onClick={() => save(false)}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="space-y-3 border-t pt-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}
function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-3 md:grid-cols-3">{children}</div>;
}
function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return <div className={`space-y-1 ${className}`}><Label className="text-xs text-muted-foreground">{label}</Label>{children}</div>;
}
function SelectField({ value, onValueChange, options, placeholder = "Select" }:
  { value: string; onValueChange: (v: string) => void; options: string[]; placeholder?: string }) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger><SelectValue placeholder={placeholder} /></SelectTrigger>
      <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
    </Select>
  );
}
function fileHandler(cb: (name: string) => void) {
  return (e: ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if (f) cb(f.name); };
}
function updateRow<K extends "qualifications" | "experiences" | "documents">(
  setForm: React.Dispatch<React.SetStateAction<EmployeeForm>>, key: K, index: number, patch: Partial<EmployeeForm[K][number]>,
) {
  setForm((f) => {
    const rows = [...f[key]] as EmployeeForm[K];
    rows[index] = { ...rows[index], ...patch } as EmployeeForm[K][number];
    return { ...f, [key]: rows };
  });
}
function removeRow(setForm: React.Dispatch<React.SetStateAction<EmployeeForm>>, key: "qualifications" | "experiences" | "documents", index: number) {
  setForm((f) => { const rows = f[key].filter((_, i) => i !== index); return { ...f, [key]: rows.length ? rows : f[key] }; });
}
