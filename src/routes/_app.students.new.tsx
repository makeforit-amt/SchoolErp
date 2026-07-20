import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Save } from "lucide-react";
import { studentRepo, masterOptions, type NewStudentInput } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/students/new")({
  head: () => ({ meta: [{ title: "Add Student — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: AddStudentPage,
});

type FormState = Partial<NewStudentInput>;

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium">{label}{required ? <span className="text-destructive"> *</span> : null}</Label>
      {children}
    </div>
  );
}

function AddStudentPage() {
  const navigate = useNavigate();
  const [f, setF] = useState<FormState>({
    academicYear: "2026-27",
    school: masterOptions.schools[0],
    branch: masterOptions.branches[0],
    entryType: "New Admission",
    board: "CBSE",
    medium: "English",
    gender: "Male",
    bloodGroup: "O+",
    transport: false,
    primaryContact: "Father",
    className: "VI",
    section: "A",
  });
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof NewStudentInput>(k: K, v: NewStudentInput[K]) =>
    setF((s) => ({ ...s, [k]: v }));

  function validate(): string | null {
    const req: (keyof NewStudentInput)[] = ["firstName", "lastName", "dob", "className", "section", "currentRollNo", "mobile", "email", "address"];
    for (const k of req) if (!f[k]) return `Missing ${String(k)}`;
    if (!studentRepo.isRollNoUnique({
      academicYear: f.academicYear!, school: f.school!, branch: f.branch!,
      className: f.className!, section: f.section!, rollNo: f.currentRollNo!,
    })) return `Roll No ${f.currentRollNo} already used in ${f.className}-${f.section}`;
    return null;
  }

  async function onSaveContinue() {
    const err = validate();
    if (err) { toast.error(err); return; }
    setSaving(true);
    try {
      const created = studentRepo.create(f as NewStudentInput);
      toast.success(`Student ${created.name} saved · ${created.admissionNo}`);
      navigate({ to: "/fees/student/$id/admission", params: { id: created.id } });
    } finally { setSaving(false); }
  }

  async function onSaveOnly() {
    const err = validate();
    if (err) { toast.error(err); return; }
    setSaving(true);
    try {
      const created = studentRepo.create(f as NewStudentInput);
      toast.success(`Student ${created.name} saved`);
      navigate({ to: "/students/$id", params: { id: created.id } });
    } finally { setSaving(false); }
  }

  const isNew = f.entryType === "New Admission";
  const isExisting = f.entryType === "Existing Student";
  const isTransfer = f.entryType === "Transfer In";
  const isMigration = f.entryType === "Migration Import";

  return (
    <div className="pb-24">
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/students"><ArrowLeft className="mr-1 h-4 w-4" /> Students</Link>
      </Button>
      <PageHeader
        title="Add Student"
        description="Complete admission form. On save the system creates the enrollment, generates admission #, opens the fee account and takes you to fee collection."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={onSaveOnly} disabled={saving}>
              <Save className="mr-1 h-4 w-4" /> Save Draft
            </Button>
            <Button size="sm" onClick={onSaveContinue} disabled={saving}>
              {saving ? "Saving…" : "Save & Continue to Fees →"}
            </Button>
          </>
        }
      />

      <div className="grid gap-4">
        <Card>
          <CardHeader><CardTitle className="text-base">Academic Context</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Academic Year" required>
              <Select value={f.academicYear} onValueChange={(v) => set("academicYear", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.academicYears.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="School" required>
              <Select value={f.school} onValueChange={(v) => set("school", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.schools.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Branch" required>
              <Select value={f.branch} onValueChange={(v) => set("branch", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.branches.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Student Entry Type" required>
              <Select value={f.entryType} onValueChange={(v) => set("entryType", v as NewStudentInput["entryType"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{masterOptions.entryTypes.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Board"><Select value={f.board} onValueChange={(v) => set("board", v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{masterOptions.boards.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></Field>
            <Field label="Medium"><Select value={f.medium} onValueChange={(v) => set("medium", v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{masterOptions.mediums.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></Field>
            <Field label="Admission Class" required>
              <Select value={f.className} onValueChange={(v) => set("className", v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{masterOptions.classes.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
            </Field>
            <Field label="Section" required>
              <Select value={f.section} onValueChange={(v) => set("section", v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{masterOptions.sections.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Identity & Roll Numbers</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Admission Number"><Input placeholder="Auto-generate if empty" value={f.admissionNo ?? ""} onChange={(e) => set("admissionNo", e.target.value)} /></Field>
            <Field label="EMIS Number"><Input value={f.emisNumber ?? ""} onChange={(e) => set("emisNumber", e.target.value)} /></Field>
            <Field label="Current Roll Number" required><Input value={f.currentRollNo ?? ""} onChange={(e) => set("currentRollNo", e.target.value)} /></Field>
            <Field label="Existing / Previous Roll No"><Input value={f.previousRollNo ?? ""} onChange={(e) => set("previousRollNo", e.target.value)} /></Field>

            {isExisting ? (
              <>
                <Field label="Previous Academic Year"><Input value={f.previousClass ?? ""} onChange={(e) => set("previousClass", e.target.value)} /></Field>
                <Field label="Previous Class"><Input value={f.previousClass ?? ""} onChange={(e) => set("previousClass", e.target.value)} /></Field>
                <Field label="Previous Section"><Input value={f.previousSection ?? ""} onChange={(e) => set("previousSection", e.target.value)} /></Field>
              </>
            ) : null}
            {isTransfer ? (
              <>
                <Field label="Previous School" required><Input value={f.previousSchool ?? ""} onChange={(e) => set("previousSchool", e.target.value)} /></Field>
                <Field label="Previous Admission #"><Input value={f.previousAdmissionNo ?? ""} onChange={(e) => set("previousAdmissionNo", e.target.value)} /></Field>
                <Field label="TC Details"><Input value={f.tcDetails ?? ""} onChange={(e) => set("tcDetails", e.target.value)} /></Field>
              </>
            ) : null}
            {isMigration ? (
              <>
                <Field label="Legacy Student ID"><Input value={f.legacyStudentId ?? ""} onChange={(e) => set("legacyStudentId", e.target.value)} /></Field>
                <Field label="Legacy Admission #"><Input value={f.legacyAdmissionNo ?? ""} onChange={(e) => set("legacyAdmissionNo", e.target.value)} /></Field>
                <Field label="Migration Source"><Input value={f.migrationSource ?? ""} onChange={(e) => set("migrationSource", e.target.value)} /></Field>
              </>
            ) : null}
            {isNew ? <p className="col-span-full text-xs text-muted-foreground">New admission — Current Roll No is required. Existing Roll No may be empty.</p> : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Personal Details</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="First Name" required><Input value={f.firstName ?? ""} onChange={(e) => set("firstName", e.target.value)} /></Field>
            <Field label="Middle Name"><Input value={f.middleName ?? ""} onChange={(e) => set("middleName", e.target.value)} /></Field>
            <Field label="Last Name" required><Input value={f.lastName ?? ""} onChange={(e) => set("lastName", e.target.value)} /></Field>
            <Field label="Display Name"><Input value={f.displayName ?? ""} onChange={(e) => set("displayName", e.target.value)} /></Field>
            <Field label="Date of Birth" required><Input type="date" value={f.dob ?? ""} onChange={(e) => set("dob", e.target.value)} /></Field>
            <Field label="Gender" required>
              <RadioGroup value={f.gender} onValueChange={(v) => set("gender", v as "Male" | "Female")} className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 text-sm"><RadioGroupItem value="Male" /> Male</label>
                <label className="flex items-center gap-2 text-sm"><RadioGroupItem value="Female" /> Female</label>
              </RadioGroup>
            </Field>
            <Field label="Blood Group"><Select value={f.bloodGroup} onValueChange={(v) => set("bloodGroup", v)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{masterOptions.bloodGroups.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select></Field>
            <Field label="Nationality"><Input value={f.nationality ?? "Indian"} onChange={(e) => set("nationality", e.target.value)} /></Field>
            <Field label="Mother Tongue"><Input value={f.motherTongue ?? ""} onChange={(e) => set("motherTongue", e.target.value)} /></Field>
            <Field label="Religion"><Input value={f.religion ?? ""} onChange={(e) => set("religion", e.target.value)} /></Field>
            <Field label="Community"><Input value={f.community ?? ""} onChange={(e) => set("community", e.target.value)} /></Field>
            <Field label="Scholarship"><Input value={f.scholarship ?? ""} onChange={(e) => set("scholarship", e.target.value)} /></Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Contact & Logistics</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Mobile" required><Input value={f.mobile ?? ""} onChange={(e) => set("mobile", e.target.value)} /></Field>
            <Field label="Email" required><Input type="email" value={f.email ?? ""} onChange={(e) => set("email", e.target.value)} /></Field>
            <Field label="Address" required>
              <Textarea rows={2} value={f.address ?? ""} onChange={(e) => set("address", e.target.value)} />
            </Field>
            <div className="flex flex-col gap-2 pt-6">
              <label className="flex items-center gap-2 text-sm"><Checkbox checked={f.transport} onCheckedChange={(v) => set("transport", Boolean(v))} /> Transport required</label>
              <label className="flex items-center gap-2 text-sm"><Checkbox checked={f.hostel} onCheckedChange={(v) => set("hostel", Boolean(v))} /> Hostel required</label>
            </div>
            <Field label="Medical Details"><Textarea rows={2} value={f.medicalDetails ?? ""} onChange={(e) => set("medicalDetails", e.target.value)} /></Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Parent / Guardian</CardTitle></CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid gap-4 sm:grid-cols-4">
              <div className="text-sm font-medium col-span-full">Father</div>
              <Field label="Name"><Input value={f.fatherName ?? ""} onChange={(e) => set("fatherName", e.target.value)} /></Field>
              <Field label="Mobile"><Input value={f.fatherMobile ?? ""} onChange={(e) => set("fatherMobile", e.target.value)} /></Field>
              <Field label="Email"><Input value={f.fatherEmail ?? ""} onChange={(e) => set("fatherEmail", e.target.value)} /></Field>
              <Field label="Occupation"><Input value={f.fatherOccupation ?? ""} onChange={(e) => set("fatherOccupation", e.target.value)} /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              <div className="text-sm font-medium col-span-full">Mother</div>
              <Field label="Name"><Input value={f.motherName ?? ""} onChange={(e) => set("motherName", e.target.value)} /></Field>
              <Field label="Mobile"><Input value={f.motherMobile ?? ""} onChange={(e) => set("motherMobile", e.target.value)} /></Field>
              <Field label="Email"><Input value={f.motherEmail ?? ""} onChange={(e) => set("motherEmail", e.target.value)} /></Field>
              <Field label="Occupation"><Input value={f.motherOccupation ?? ""} onChange={(e) => set("motherOccupation", e.target.value)} /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              <div className="text-sm font-medium col-span-full">Guardian (optional)</div>
              <Field label="Name"><Input value={f.guardianName ?? ""} onChange={(e) => set("guardianName", e.target.value)} /></Field>
              <Field label="Relationship"><Input value={f.guardianRelation ?? ""} onChange={(e) => set("guardianRelation", e.target.value)} /></Field>
              <Field label="Mobile"><Input value={f.guardianMobile ?? ""} onChange={(e) => set("guardianMobile", e.target.value)} /></Field>
              <Field label="Primary Contact">
                <Select value={f.primaryContact} onValueChange={(v) => set("primaryContact", v as "Father" | "Mother" | "Guardian")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Father">Father</SelectItem>
                    <SelectItem value="Mother">Mother</SelectItem>
                    <SelectItem value="Guardian">Guardian</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
