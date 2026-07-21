import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Plus, Download, X, Trash2, Pencil, Eye, EyeOff } from "lucide-react";
import { teacherRepo } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/teachers")({
  head: () => ({
    meta: [{ title: "Teachers — AVT NOVA" }, { name: "robots", content: "noindex" }],
  }),
  component: TeachersPage,
});

/* ---------------------------------------------------------------------- */
/*  Static option lists                                                    */
/* ---------------------------------------------------------------------- */

const GENDER_OPTIONS = ["Male", "Female", "Other"];
const BLOOD_GROUP_OPTIONS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const SUBJECT_OPTIONS = [
  "English",
  "Mathematics",
  "Science",
  "Social Studies",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science",
  "Hindi",
  "Tamil",
  "Physical Education",
  "Arts",
];
const BRANCH_OPTIONS = ["North", "South", "All"];
const departments = [
  "Mathematics",
  "Science",
  "English",
  "Social Studies",
  "Languages",
  "Computer Science",
  "Physical Education",
  "Arts",
];
const designations = [
  "Nursery Teacher",
  "Primary Teacher",
  "Middle School Teacher",
  "High School Teacher",
  "Senior Teacher",
  "HOD",
  "Vice Principal",
  "Principal",
  "Coordinator",
  "Administrator",
  "Part-time",
  "Contractual teacher",
  "Growth post",
];
const CLASS_OPTIONS = [
  "Nursery",
  "LKG-A",
  "LKG-B",
  "LKG-C",
  "LKG-D",
  "UKG-A",
  "UKG-B",
  "UKG-C",
  "UKG-D",
  "I-A",
  "I-B",
  "I-C",
  "I-D",
  "II-A",
  "II-B",
  "II-C",
  "II-D",
  "III-A",
  "III-B",
  "III-C",
  "III-D",
  "IV-A",
  "IV-B",
  "IV-C",
  "IV-D",
  "V-A",
  "V-B",
  "V-C",
  "V-D",
  "VI-A",
  "VI-B",
  "VI-C",
  "VI-D",
  "VII-A",
  "VII-B",
  "VII-C",
  "VII-D",
  "VIII-A",
  "VIII-B",
  "VIII-C",
  "VIII-D",
  "IX-A",
  "IX-B",
  "IX-C",
  "IX-D",
  "X-A",
  "X-B",
  "X-C",
  "X-D",
  "XI-A",
  "XI-B",
  "XI-C",
  "XI-D",
  "XII-A",
  "XII-B",
  "XII-C",
  "XII-D",
];
const TEACHER_TYPE_OPTIONS = ["Pre School", "Primary", "Middle & High"];
const EMPLOYMENT_TYPE_OPTIONS = [
  "Teacher",
  "Substitute",
  "Teaching Assistant",
  "Tutor & Academic Mentor",
  "Professor",
  "Lecturer",
  "Instructor",
  "Tutor",
  "Mentor",
  "Counselor",
];
const BOARD_OPTIONS = ["CBSE", "ICSE", "State Board", "IB", "IGCSE"];

// Degree options for the Qualification section
const DEGREE_OPTIONS = ["B.E.", "M.B.B.S.", "M.B.A.", "B.A.", "M.A.", "B.Sc.", "M.Sc.", "PhD"];

// Academic Year options for the Academic Allocation section
const ACADEMIC_YEAR_OPTIONS = ["2024-25", "2025-26", "2026-27"];

// Subject options for the Academic Allocation section
const ACADEMIC_ALLOCATION_SUBJECT_OPTIONS = [
  "Mathematics",
  "English Language",
  "English Literature",
  "Physics",
  "Chemistry",
  "Biology",
  "General Science",
  "Hindi",
  "Tamil",
  "Sanskrit",
  "French",
  "History",
  "Civics",
  "Geography",
  "Economics",
  "Computer Science",
  "Physical Education",
  "Music",
  "Painting",
];

// NOTE: "On Leave" is a new status value. Make sure the Teacher type /
// erp-store.ts also allows "Active" | "Inactive" | "On Leave" for `status`,
// otherwise TypeScript will complain when calling teacherRepo.setStatus().
const STATUS_OPTIONS = ["Active", "Inactive", "On Leave"] as const;
type TeacherStatus = (typeof STATUS_OPTIONS)[number];

// Employee ID entry mode: auto-generated for new joiners, manually typed for
// teachers who already have an existing Employee ID (e.g. legacy records).
// Selecting "old" and typing an ID that matches an existing teacher will
// auto-load that teacher's full record into the form (see
// `handleManualEmployeeIdChange`), so the user only needs to touch the
// field(s) they actually want to change.
type EmployeeIdMode = "new" | "old";

/* ---------------------------------------------------------------------- */
/*  Form state shapes                                                      */
/* ---------------------------------------------------------------------- */

type QualificationRow = {
  id: string;
  degree: string;
  institution: string;
  yearOfPassing: string;
  percentage: string;
};

type ExperienceRow = {
  id: string;
  organization: string;
  designation: string;
  fromDate: string;
  toDate: string;
};

type AcademicAllocationRow = {
  id: string;
  academicYear: string;
  board: string;
  classes: string;
  sections: string;
  subjects: string;
  classTeacherAssignment: string;
};

const emptyIdentity = {
  profilePhoto: null as File | null,
  profilePhotoPreview: "",
  firstName: "",
  lastName: "",
  dob: "",
  gender: "",
  bloodGroup: "",
  mobile: "",
  email: "",
  subjects: [] as string[],
};

const emptyLogin = {
  createLogin: false,
  username: "",
  email: "",
  tempPassword: "",
  confirmPassword: "",
};

const emptyEmployment = {
  school: "",
  branch: "",
  department: "",
  designation: "",
  teacherType: "",
  joiningDate: "",
  employmentType: "",
  reportingManager: "",
};

function newId() {
  return Math.random().toString(36).slice(2, 10);
}

function newQualificationRow(): QualificationRow {
  return { id: newId(), degree: "", institution: "", yearOfPassing: "", percentage: "" };
}

function newExperienceRow(): ExperienceRow {
  return { id: newId(), organization: "", designation: "", fromDate: "", toDate: "" };
}

function newAcademicRow(): AcademicAllocationRow {
  return {
    id: newId(),
    academicYear: "",
    board: "",
    classes: "",
    sections: "",
    subjects: "",
    classTeacherAssignment: "",
  };
}

/** Required field marker */
function Req() {
  return <span className="text-red-500">*</span>;
}

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@(gmail|yahoo)\.com$/;
const PASSWORD_RE = /^[A-Za-z0-9]+$/;
const MOBILE_RE = /^[0-9]{10}$/;

/** Reads a File into a base64 data-URL so the photo can be persisted in the store */
function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Small traffic-light style status indicator: red / yellow / green dots,
 *  the dot matching the current status is solid, the others are dim.
 *  Clicking a dot updates the teacher's status immediately (real-time). */
function StatusDots({
  status,
  onChange,
}: {
  status: string;
  onChange: (next: TeacherStatus) => void;
}) {
  const dotConfig: { value: TeacherStatus; color: string; label: string }[] = [
    { value: "Inactive", color: "bg-red-500", label: "Inactive" },
    { value: "On Leave", color: "bg-yellow-400", label: "On Leave" },
    { value: "Active", color: "bg-emerald-500", label: "Active" },
  ];

  return (
    <div className="flex items-center gap-1.5">
      {dotConfig.map((d) => {
        const isCurrent = status === d.value;
        return (
          <button
            key={d.value}
            type="button"
            title={d.label}
            onClick={() => onChange(d.value)}
            className={`h-3.5 w-3.5 rounded-full border transition ${
              isCurrent
                ? `${d.color} border-transparent`
                : "border-muted-foreground/30 bg-transparent hover:bg-muted"
            }`}
          />
        );
      })}
    </div>
  );
}

/** Password input with a show/hide "eye" toggle button. */
function PasswordInput({
  id,
  value,
  placeholder,
  onChange,
}: {
  id: string;
  value: string;
  placeholder?: string;
  onChange: (v: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        placeholder={placeholder}
        className="pr-9"
        onChange={(e) => onChange(e.target.value)}
      />
      <button
        type="button"
        tabIndex={-1}
        onClick={() => setVisible((v) => !v)}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        title={visible ? "Hide password" : "Show password"}
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

function TeachersPage() {
  const teachers = teacherRepo.useAll();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [viewingTeacherId, setViewingTeacherId] = useState<string | null>(null);
  const [deleteTeacherId, setDeleteTeacherId] = useState<string | null>(null);

  const [identity, setIdentity] = useState(emptyIdentity);
  const [login, setLogin] = useState(emptyLogin);
  const [employment, setEmployment] = useState(emptyEmployment);
  const [qualifications, setQualifications] = useState<QualificationRow[]>([newQualificationRow()]);
  const [experiences, setExperiences] = useState<ExperienceRow[]>([newExperienceRow()]);
  const [academicAllocations, setAcademicAllocations] = useState<AcademicAllocationRow[]>([
    newAcademicRow(),
  ]);
  const [saving, setSaving] = useState(false);

  // Employee ID: "new" auto-generates on save, "old" lets the user type an
  // existing Employee ID manually (e.g. migrating a legacy teacher record,
  // or editing a teacher by their Employee ID).
  const [employeeIdMode, setEmployeeIdMode] = useState<EmployeeIdMode>("new");
  const [manualEmployeeId, setManualEmployeeId] = useState("");

  // When set, the dialog is in "edit" mode: Save will update this teacher's
  // existing record instead of creating a new one. This gets set either by
  // clicking the row's Edit button, or automatically when "Old" Employee ID
  // mode is selected and the typed ID matches an existing teacher.
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);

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

  const viewingTeacher = useMemo(
    () => teachers.find((t) => t.id === viewingTeacherId) ?? null,
    [teachers, viewingTeacherId],
  );

  // True if ANY experience row has a 'From' date that is on/after its 'To'
  // date. Used to show a live warning banner and to disable the Save button,
  // so the bad state can never slip through to submit.
  const hasExperienceDateError = useMemo(
    () => experiences.some((r) => r.fromDate && r.toDate && r.fromDate > r.toDate),
    [experiences],
  );

  function changeStatus(id: string, next: TeacherStatus) {
    teacherRepo.setStatus(id, next);
    toast.success(`Status set to ${next}`);
  }

  /** Clears every form section back to blank, WITHOUT touching Employee ID
   *  mode / editing state. Used whenever we need a clean slate — e.g. when
   *  the typed "Old" Employee ID no longer matches anyone, or when the user
   *  switches the Employee ID mode. */
  function clearFormFields() {
    setIdentity(emptyIdentity);
    setLogin(emptyLogin);
    setEmployment(emptyEmployment);
    setQualifications([newQualificationRow()]);
    setExperiences([newExperienceRow()]);
    setAcademicAllocations([newAcademicRow()]);
  }

  function resetForm() {
    clearFormFields();
    setEmployeeIdMode("new");
    setManualEmployeeId("");
    setEditingTeacherId(null);
  }

  /** Loads every section of the form from an existing teacher record. Used
   *  by both the row-level Edit button and the "Old" Employee ID auto-fill,
   *  so both entry points behave identically. Any field the user doesn't
   *  touch afterwards is saved back exactly as it was — only fields the
   *  user actually edits change. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function populateFormFromTeacher(t: any) {
    const [firstName, ...rest] = (t.name || "").split(" ");
    setIdentity({
      profilePhoto: null,
      profilePhotoPreview: t.photoUrl || "",
      firstName: firstName || "",
      lastName: rest.join(" "),
      dob: t.dob || "",
      gender: t.gender || "",
      bloodGroup: t.bloodGroup || "",
      mobile: t.mobile || "",
      email: t.email || "",
      subjects: t.subjects ? [...t.subjects] : [],
    });
    setLogin({
      createLogin: !!t.loginAccount,
      username: t.loginAccount?.username || "",
      email: t.loginAccount?.email || "",
      tempPassword: "",
      confirmPassword: "",
    });
    setEmployment({
      school: t.school || "",
      branch: t.branch || "",
      department: t.department || "",
      designation: t.designation || "",
      teacherType: t.teacherType || "",
      joiningDate: t.joiningDate || "",
      employmentType: t.employmentType || "",
      reportingManager: t.reportingManager || "",
    });
    setQualifications(
      t.qualifications && t.qualifications.length > 0
        ? t.qualifications.map((q: Omit<QualificationRow, "id">) => ({ id: newId(), ...q }))
        : [newQualificationRow()],
    );
    setExperiences(
      t.experiences && t.experiences.length > 0
        ? t.experiences.map((e: Omit<ExperienceRow, "id">) => ({ id: newId(), ...e }))
        : [newExperienceRow()],
    );
    setAcademicAllocations(
      t.academicAllocations && t.academicAllocations.length > 0
        ? t.academicAllocations.map((a: Omit<AcademicAllocationRow, "id">) => ({
            id: newId(),
            ...a,
          }))
        : [newAcademicRow()],
    );
  }

  /** Opens the Add/Edit dialog pre-filled for an existing teacher. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function openEditDialog(t: any) {
    populateFormFromTeacher(t);
    setEmployeeIdMode("old");
    setManualEmployeeId(t.employeeId);
    setEditingTeacherId(t.id);
    setOpen(true);
  }

  /** Fired on every keystroke of the manually-typed Employee ID (in "Old"
   *  mode). As soon as the typed value matches an existing teacher's
   *  Employee ID exactly, that teacher's full record is auto-loaded into
   *  the form so the user can change just what's needed and save — nothing
   *  else gets touched. If the ID is edited further and no longer matches
   *  anyone (or is cleared), the form is wiped back to blank so no stale
   *  auto-filled data lingers around. */
  function handleManualEmployeeIdChange(value: string) {
    setManualEmployeeId(value);
    const trimmed = value.trim();

    if (!trimmed) {
      if (editingTeacherId) clearFormFields();
      setEditingTeacherId(null);
      return;
    }

    const match = teachers.find((t) => t.employeeId.toLowerCase() === trimmed.toLowerCase());
    if (match) {
      if (match.id !== editingTeacherId) {
        populateFormFromTeacher(match);
        setEditingTeacherId(match.id);
        toast.success(`Existing record for ${match.name} loaded`);
      }
    } else if (editingTeacherId) {
      // Previously matched a record but the ID has since been edited away
      // from it — clear the auto-filled data instead of leaving it behind.
      clearFormFields();
      setEditingTeacherId(null);
    }
  }

  function handlePhotoChange(file: File | null) {
    setIdentity((s) => ({
      ...s,
      profilePhoto: file,
      profilePhotoPreview: file ? URL.createObjectURL(file) : "",
    }));
  }

  function toggleSubject(subject: string) {
    setIdentity((s) => ({
      ...s,
      subjects: s.subjects.includes(subject)
        ? s.subjects.filter((sub) => sub !== subject)
        : [...s.subjects, subject],
    }));
  }

  /* ---- qualification rows ---- */
  function updateQualification(id: string, patch: Partial<QualificationRow>) {
    setQualifications((rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  function addQualification() {
    setQualifications((rows) => [...rows, newQualificationRow()]);
  }
  function removeQualification(id: string) {
    setQualifications((rows) => (rows.length > 1 ? rows.filter((r) => r.id !== id) : rows));
  }

  /* ---- experience rows ---- */
  function updateExperience(id: string, patch: Partial<ExperienceRow>) {
    setExperiences((rows) =>
      rows.map((r) => {
        if (r.id !== id) return r;
        // Date-range validity (From must be earlier than To) is now derived
        // live via `hasExperienceDateError` and shown as an inline banner +
        // red border, and blocks the Save button — no need to toast on
        // every keystroke here.
        return { ...r, ...patch };
      }),
    );
  }
  function addExperience() {
    setExperiences((rows) => [...rows, newExperienceRow()]);
  }
  function removeExperience(id: string) {
    setExperiences((rows) => (rows.length > 1 ? rows.filter((r) => r.id !== id) : rows));
  }

  /* ---- academic allocation rows ---- */
  function updateAcademic(id: string, patch: Partial<AcademicAllocationRow>) {
    setAcademicAllocations((rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  function addAcademic() {
    setAcademicAllocations((rows) => [...rows, newAcademicRow()]);
  }
  function removeAcademic(id: string) {
    setAcademicAllocations((rows) => (rows.length > 1 ? rows.filter((r) => r.id !== id) : rows));
  }
  function toggleAcademicClass(rowId: string, cls: string) {
    setAcademicAllocations((rows) =>
      rows.map((r) => {
        if (r.id !== rowId) return r;
        const current = r.classes
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean);
        const next = current.includes(cls) ? current.filter((c) => c !== cls) : [...current, cls];
        return { ...r, classes: next.join(", ") };
      }),
    );
  }
  function toggleAcademicSubject(rowId: string, subject: string) {
    setAcademicAllocations((rows) =>
      rows.map((r) => {
        if (r.id !== rowId) return r;
        const current = r.subjects
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        const next = current.includes(subject)
          ? current.filter((s) => s !== subject)
          : [...current, subject];
        return { ...r, subjects: next.join(", ") };
      }),
    );
  }

  function validate(): string | null {
    // Employee ID
    if (employeeIdMode === "old" && !manualEmployeeId.trim())
      return "Employee ID is required when 'Old' is selected";

    // Identity
    if (!identity.firstName.trim()) return "First Name is required";
    if (!identity.lastName.trim()) return "Last Name is required";
    if (!identity.dob) return "Date of Birth is required";
    if (!identity.gender) return "Gender is required";
    if (!identity.bloodGroup) return "Blood Group is required";
    if (!MOBILE_RE.test(identity.mobile.trim())) return "Enter a valid 10-digit Mobile number";
    if (!EMAIL_RE.test(identity.email.trim()))
      return "Email must be a valid @gmail.com or @yahoo.com address";
    if (identity.subjects.length === 0) return "Select at least one Subject";

    // Login (only if account creation enabled)
    if (login.createLogin) {
      if (!login.username.trim()) return "Username is required";
      if (!EMAIL_RE.test(login.email.trim()))
        return "Login Email must be a valid @gmail.com or @yahoo.com address";
      // When editing an existing login, leaving both password fields blank
      // means "keep the current password" — only validate if the user
      // actually typed something in either field.
      const touchedPassword = login.tempPassword || login.confirmPassword;
      if (!editingTeacherId || touchedPassword) {
        if (!PASSWORD_RE.test(login.tempPassword))
          return "Temporary Password must use only A-Z, a-z, 0-9 (no special characters)";
        if (!PASSWORD_RE.test(login.confirmPassword))
          return "Confirm Password must use only A-Z, a-z, 0-9 (no special characters)";
        if (login.tempPassword !== login.confirmPassword) return "Passwords do not match";
      }
    }

    // Employment
    if (!employment.department.trim()) return "Department is required";
    if (!employment.designation.trim()) return "Designation is required";
    if (!employment.teacherType) return "Teacher Type is required";
    if (!employment.employmentType) return "Employment Type is required";

    // Experience — From date must be earlier than To date
    for (let i = 0; i < experiences.length; i++) {
      const row = experiences[i];
      if (row.fromDate && row.toDate && row.fromDate > row.toDate) {
        return `Experience record ${i + 1}: 'From' date must be earlier than 'To' date`;
      }
    }

    return null;
  }

  async function handleSubmit() {
    console.log("[Save Teacher] button clicked");

    const error = validate();
    if (error) {
      console.log("[Save Teacher] validation failed:", error);
      toast.error(error);
      return;
    }
    console.log("[Save Teacher] validation passed");

    const isEditing = !!editingTeacherId;
    const existing = isEditing ? teachers.find((t) => t.id === editingTeacherId) : null;

    if (!isEditing && typeof teacherRepo?.create !== "function") {
      console.error("[Save Teacher] teacherRepo.create is not a function:", teacherRepo);
      toast.error("Save is misconfigured: teacherRepo.create is missing. Check erp-store.ts");
      return;
    }
    if (isEditing && typeof teacherRepo?.update !== "function") {
      console.error("[Save Teacher] teacherRepo.update is not a function:", teacherRepo);
      toast.error(
        "Update is misconfigured: teacherRepo.update is missing. Add an update(id, patch) method to erp-store.ts",
      );
      return;
    }

    setSaving(true);
    try {
      const seq = teachers.length + 1;
      const employeeId = isEditing
        ? manualEmployeeId.trim() || existing?.employeeId || ""
        : employeeIdMode === "old"
          ? manualEmployeeId.trim()
          : `EMP-${1000 + seq}`;
      const teacherCode = existing?.teacherCode ?? `TCH-${1000 + seq}`;
      const userId = existing?.loginAccount?.userId || (login.createLogin ? `USR-${1000 + seq}` : "");

      // Persist the photo as a base64 data URL so it survives a refresh and
      // is available immediately in the table (object URLs are only valid
      // for the current browser session). If no new photo was picked, keep
      // whatever was already loaded into the preview (existing photo when
      // editing, or blank for a fresh record).
      const photoUrl = identity.profilePhoto
        ? await readFileAsDataUrl(identity.profilePhoto)
        : identity.profilePhotoPreview;

      // Keep the existing password when editing and the user left both
      // password fields blank; otherwise use whatever was typed.
      const loginAccount = login.createLogin
        ? {
            userId,
            username: login.username.trim(),
            email: login.email.trim(),
            ...(login.tempPassword ? { password: login.tempPassword } : {}),
          }
        : null;

      const payload = {
        employeeId,
        teacherCode,
        name: `${identity.firstName.trim()} ${identity.lastName.trim()}`.trim(),
        dob: identity.dob,
        gender: identity.gender,
        bloodGroup: identity.bloodGroup,
        mobile: identity.mobile.trim(),
        email: identity.email.trim(),
        subjects: identity.subjects,
        photoUrl,
        loginAccount,
        school: employment.school.trim(),
        branch: employment.branch,
        department: employment.department.trim(),
        designation: employment.designation.trim(),
        teacherType: employment.teacherType,
        joiningDate: employment.joiningDate,
        employmentType: employment.employmentType,
        reportingManager: employment.reportingManager.trim(),
        qualifications: qualifications.filter((r) => r.degree.trim() || r.institution.trim()),
        experiences: experiences.filter((r) => r.organization.trim() || r.designation.trim()),
        academicAllocations: academicAllocations.filter(
          (r) => r.academicYear.trim() || r.classes.trim(),
        ),
        classes: academicAllocations.flatMap((r) =>
          r.classes
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean),
        ),
        isClassTeacher: academicAllocations.some((r) => r.classTeacherAssignment.trim()),
        classTeacherOf:
          academicAllocations.find((r) => r.classTeacherAssignment.trim())
            ?.classTeacherAssignment ?? "",
        workloadPerWeek: existing?.workloadPerWeek ?? 0,
        attendancePct: existing?.attendancePct ?? 100,
        status: existing?.status ?? "Active",
      };

      if (isEditing && editingTeacherId) {
        console.log("[Save Teacher] calling teacherRepo.update with:", editingTeacherId, payload);
        const result = teacherRepo.update(editingTeacherId, payload);
        console.log("[Save Teacher] teacherRepo.update returned:", result);
        toast.success("Teacher updated");
      } else {
        console.log("[Save Teacher] calling teacherRepo.create with:", payload);
        const result = teacherRepo.create(payload);
        console.log("[Save Teacher] teacherRepo.create returned:", result);
        toast.success("Teacher added");
      }

      resetForm();
      setOpen(false);
    } catch (err) {
      // Surface the REAL error message instead of a generic one, so we
      // can see exactly what erp-store.ts is complaining about.
      console.error("[Save Teacher] threw an error:", err);
      const message = err instanceof Error ? err.message : String(err);
      toast.error(`Save failed: ${message}`);
    } finally {
      setSaving(false);
    }
  }

  function handleDeleteConfirmed() {
    if (!deleteTeacherId) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const repo = teacherRepo as any;
    const removeFn = repo.remove ?? repo.delete;
    if (typeof removeFn !== "function") {
      console.error("[Delete Teacher] teacherRepo.remove/delete is not a function:", teacherRepo);
      toast.error("Delete is misconfigured: teacherRepo.remove is missing. Check erp-store.ts");
      return;
    }
    removeFn.call(teacherRepo, deleteTeacherId);
    toast.success("Teacher deleted");
    setDeleteTeacherId(null);
  }

  return (
    <div>
      <PageHeader
        title="Teachers"
        description={`${teachers.length} teachers · ${teachers.filter((t) => t.isClassTeacher).length} class teachers.`}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("Export queued")}>
              <Download className="h-4 w-4" /> Export
            </Button>
            <Dialog
              open={open}
              onOpenChange={(v) => {
                setOpen(v);
                if (!v) resetForm();
              }}
            >
              <DialogTrigger asChild>
                <Button size="sm" onClick={() => resetForm()}>
                  <Plus className="h-4 w-4" /> Add Teacher
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] w-[95vw] overflow-y-auto sm:max-w-5xl">
                <DialogHeader>
                  <DialogTitle>{editingTeacherId ? "Edit Teacher" : "Add Teacher"}</DialogTitle>
                </DialogHeader>

                <div className="space-y-6 py-2">
                  {/* ---------------- Identity ---------------- */}
                  <section>
                    <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Identity</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Employee ID</Label>
                        <div className="flex gap-2">
                          <Select
                            value={employeeIdMode}
                            onValueChange={(v) => {
                              setEmployeeIdMode(v as EmployeeIdMode);
                              setManualEmployeeId("");
                              setEditingTeacherId(null);
                              // Switching modes always starts from a clean
                              // slate — "New" should never carry over data
                              // that got auto-filled while in "Old" mode.
                              clearFormFields();
                            }}
                          >
                            <SelectTrigger className="w-28 shrink-0">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new">New</SelectItem>
                              <SelectItem value="old">Old</SelectItem>
                            </SelectContent>
                          </Select>
                          {employeeIdMode === "old" ? (
                            <Input
                              placeholder="Enter existing Employee ID"
                              value={manualEmployeeId}
                              onChange={(e) => handleManualEmployeeIdChange(e.target.value)}
                            />
                          ) : (
                            <Input value="Auto generated on save" disabled />
                          )}
                        </div>
                        {employeeIdMode === "old" && editingTeacherId ? (
                          <p className="mt-1 text-xs text-emerald-600">
                            Existing record loaded — only the fields you change will be updated.
                          </p>
                        ) : null}
                      </div>
                      <div>
                        <Label>Teacher Code</Label>
                        <Input value="Auto generated on save" disabled />
                      </div>
                      <div className="col-span-2">
                        <Label htmlFor="profilePhoto">Profile Photo</Label>
                        <div className="flex items-center gap-3">
                          <Input
                            id="profilePhoto"
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePhotoChange(e.target.files?.[0] ?? null)}
                          />
                          {identity.profilePhotoPreview ? (
                            <img
                              src={identity.profilePhotoPreview}
                              alt="Preview"
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : null}
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="firstName">
                          First Name <Req />
                        </Label>
                        <Input
                          id="firstName"
                          value={identity.firstName}
                          onChange={(e) =>
                            setIdentity((s) => ({ ...s, firstName: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">
                          Last Name <Req />
                        </Label>
                        <Input
                          id="lastName"
                          value={identity.lastName}
                          onChange={(e) => setIdentity((s) => ({ ...s, lastName: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="dob">
                          Date of Birth <Req />
                        </Label>
                        <Input
                          id="dob"
                          type="date"
                          value={identity.dob}
                          onChange={(e) => setIdentity((s) => ({ ...s, dob: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label>
                          Gender <Req />
                        </Label>
                        <Select
                          value={identity.gender}
                          onValueChange={(v) => setIdentity((s) => ({ ...s, gender: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            {GENDER_OPTIONS.map((g) => (
                              <SelectItem key={g} value={g}>
                                {g}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>
                          Blood Group <Req />
                        </Label>
                        <Select
                          value={identity.bloodGroup}
                          onValueChange={(v) => setIdentity((s) => ({ ...s, bloodGroup: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select blood group" />
                          </SelectTrigger>
                          <SelectContent>
                            {BLOOD_GROUP_OPTIONS.map((b) => (
                              <SelectItem key={b} value={b}>
                                {b}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="mobile">
                          Mobile <Req />
                        </Label>
                        <Input
                          id="mobile"
                          value={identity.mobile}
                          maxLength={10}
                          placeholder="10-digit number"
                          onChange={(e) =>
                            setIdentity((s) => ({
                              ...s,
                              mobile: e.target.value.replace(/[^0-9]/g, ""),
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">
                          Email <Req />
                        </Label>
                        <Input
                          id="email"
                          value={identity.email}
                          placeholder="name@gmail.com"
                          onChange={(e) => setIdentity((s) => ({ ...s, email: e.target.value }))}
                        />
                      </div>
                      <div className="col-span-2">
                        <Label>
                          Subjects <Req />
                        </Label>
                        <div className="mb-2 flex flex-wrap gap-2">
                          {identity.subjects.map((s) => (
                            <Badge key={s} variant="secondary" className="gap-1">
                              {s}
                              <button
                                type="button"
                                onClick={() => toggleSubject(s)}
                                className="ml-1"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                        <Select onValueChange={(v) => toggleSubject(v)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Add a subject" />
                          </SelectTrigger>
                          <SelectContent>
                            {SUBJECT_OPTIONS.map((s) => (
                              <SelectItem key={s} value={s}>
                                {identity.subjects.includes(s) ? "✓ " : ""}
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </section>

                  {/* ---------------- Login ---------------- */}
                  <section>
                    <div className="mb-3 flex items-center gap-2">
                      <input
                        id="createLogin"
                        type="checkbox"
                        className="h-4 w-4"
                        checked={login.createLogin}
                        onChange={(e) => setLogin((s) => ({ ...s, createLogin: e.target.checked }))}
                      />
                      <Label
                        htmlFor="createLogin"
                        className="cursor-pointer text-sm font-semibold text-muted-foreground"
                      >
                        Login — Create Login Account
                      </Label>
                    </div>
                    {login.createLogin ? (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label>User ID</Label>
                          <Input value="Auto generated on save" disabled />
                        </div>
                        <div>
                          <Label htmlFor="username">
                            Username <Req />
                          </Label>
                          <Input
                            id="username"
                            value={login.username}
                            onChange={(e) => setLogin((s) => ({ ...s, username: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label htmlFor="loginEmail">
                            Email <Req />
                          </Label>
                          <Input
                            id="loginEmail"
                            value={login.email}
                            placeholder="name@gmail.com"
                            onChange={(e) => setLogin((s) => ({ ...s, email: e.target.value }))}
                          />
                        </div>
                        <div />
                        <div>
                          <Label htmlFor="tempPassword">
                            Login Password {editingTeacherId ? null : <Req />}
                          </Label>
                          <PasswordInput
                            id="tempPassword"
                            value={login.tempPassword}
                            placeholder={
                              editingTeacherId ? "Leave blank to keep current password" : "A-Z, a-z, 0-9 only"
                            }
                            onChange={(v) => setLogin((s) => ({ ...s, tempPassword: v }))}
                          />
                        </div>
                        <div>
                          <Label htmlFor="confirmPassword">
                            Confirm Password {editingTeacherId ? null : <Req />}
                          </Label>
                          <PasswordInput
                            id="confirmPassword"
                            value={login.confirmPassword}
                            placeholder={
                              editingTeacherId ? "Leave blank to keep current password" : "A-Z, a-z, 0-9 only"
                            }
                            onChange={(v) => setLogin((s) => ({ ...s, confirmPassword: v }))}
                          />
                        </div>
                      </div>
                    ) : null}
                  </section>

                  {/* ---------------- Employment ---------------- */}
                  <section>
                    <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Employment</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="school">School</Label>
                        <Input
                          id="school"
                          value={employment.school}
                          onChange={(e) => setEmployment((s) => ({ ...s, school: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label>Branch</Label>
                        <Select
                          value={employment.branch}
                          onValueChange={(v) => setEmployment((s) => ({ ...s, branch: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select branch" />
                          </SelectTrigger>
                          <SelectContent>
                            {BRANCH_OPTIONS.map((b) => (
                              <SelectItem key={b} value={b}>
                                {b}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>
                          Department <Req />
                        </Label>
                        <Select
                          value={employment.department}
                          onValueChange={(v) => setEmployment((s) => ({ ...s, department: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            {departments.map((d) => (
                              <SelectItem key={d} value={d}>
                                {d}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>
                          Designation <Req />
                        </Label>
                        <Select
                          value={employment.designation}
                          onValueChange={(v) => setEmployment((s) => ({ ...s, designation: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select designation" />
                          </SelectTrigger>
                          <SelectContent>
                            {designations.map((d) => (
                              <SelectItem key={d} value={d}>
                                {d}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>
                          Teacher Type <Req />
                        </Label>
                        <Select
                          value={employment.teacherType}
                          onValueChange={(v) => setEmployment((s) => ({ ...s, teacherType: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select teacher type" />
                          </SelectTrigger>
                          <SelectContent>
                            {TEACHER_TYPE_OPTIONS.map((t) => (
                              <SelectItem key={t} value={t}>
                                {t}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="joiningDate">Joining Date</Label>
                        <Input
                          id="joiningDate"
                          type="date"
                          value={employment.joiningDate}
                          onChange={(e) =>
                            setEmployment((s) => ({ ...s, joiningDate: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label>
                          Employment Type <Req />
                        </Label>
                        <Select
                          value={employment.employmentType}
                          onValueChange={(v) => setEmployment((s) => ({ ...s, employmentType: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select employment type" />
                          </SelectTrigger>
                          <SelectContent>
                            {EMPLOYMENT_TYPE_OPTIONS.map((t) => (
                              <SelectItem key={t} value={t}>
                                {t}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="reportingManager">Reporting Manager</Label>
                        <Input
                          id="reportingManager"
                          value={employment.reportingManager}
                          onChange={(e) =>
                            setEmployment((s) => ({ ...s, reportingManager: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  </section>

                  {/* ---------------- Qualification ---------------- */}
                  <section>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-muted-foreground">Qualification</h3>
                      <Button variant="outline" size="sm" onClick={addQualification}>
                        <Plus className="h-4 w-4" /> Add
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {qualifications.map((row, idx) => (
                        <div key={row.id} className="rounded border p-3">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">Record {idx + 1}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeQualification(row.id)}
                              disabled={qualifications.length === 1}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Label>Degree</Label>
                              <Select
                                value={row.degree}
                                onValueChange={(v) => updateQualification(row.id, { degree: v })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select degree" />
                                </SelectTrigger>
                                <SelectContent>
                                  {DEGREE_OPTIONS.map((d) => (
                                    <SelectItem key={d} value={d}>
                                      {d}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Institution</Label>
                              <Input
                                value={row.institution}
                                onChange={(e) =>
                                  updateQualification(row.id, { institution: e.target.value })
                                }
                              />
                            </div>
                            <div>
                              <Label>Year of Passing</Label>
                              <Input
                                value={row.yearOfPassing}
                                onChange={(e) =>
                                  updateQualification(row.id, { yearOfPassing: e.target.value })
                                }
                              />
                            </div>
                            <div>
                              <Label>Percentage / CGPA</Label>
                              <Input
                                value={row.percentage}
                                onChange={(e) =>
                                  updateQualification(row.id, { percentage: e.target.value })
                                }
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ---------------- Experience ---------------- */}
                  <section>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-muted-foreground">Experience</h3>
                      <Button variant="outline" size="sm" onClick={addExperience}>
                        <Plus className="h-4 w-4" /> Add
                      </Button>
                    </div>
                    {hasExperienceDateError ? (
                      <div className="mb-3 rounded border border-red-500 bg-red-50 px-3 py-2 text-xs text-red-600">
                        One or more Experience records have a 'From' date that is not earlier
                        than the 'To' date. Fix the highlighted record(s) before saving.
                      </div>
                    ) : null}
                    <div className="space-y-3">
                      {experiences.map((row, idx) => {
                        const hasDateError =
                          !!row.fromDate && !!row.toDate && row.fromDate > row.toDate;
                        return (
                          <div key={row.id} className="rounded border p-3">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">
                                Record {idx + 1}
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeExperience(row.id)}
                                disabled={experiences.length === 1}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <Label>Organization</Label>
                                <Input
                                  value={row.organization}
                                  onChange={(e) =>
                                    updateExperience(row.id, { organization: e.target.value })
                                  }
                                />
                              </div>
                              <div>
                                <Label>Designation</Label>
                                <Select
                                  value={row.designation}
                                  onValueChange={(v) =>
                                    updateExperience(row.id, { designation: v })
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select designation" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {designations.map((d) => (
                                      <SelectItem key={d} value={d}>
                                        {d}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label>From</Label>
                                <Input
                                  type="date"
                                  value={row.fromDate}
                                  className={hasDateError ? "border-red-500" : undefined}
                                  onChange={(e) =>
                                    updateExperience(row.id, { fromDate: e.target.value })
                                  }
                                />
                              </div>
                              <div>
                                <Label>To</Label>
                                <Input
                                  type="date"
                                  value={row.toDate}
                                  className={hasDateError ? "border-red-500" : undefined}
                                  onChange={(e) =>
                                    updateExperience(row.id, { toDate: e.target.value })
                                  }
                                />
                              </div>
                              {hasDateError ? (
                                <div className="col-span-2 text-xs text-red-500">
                                  'From' date must be earlier than 'To' date
                                </div>
                              ) : null}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* ---------------- Academic Allocation ---------------- */}
                  <section>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-muted-foreground">
                        Academic Allocation
                      </h3>
                      <Button variant="outline" size="sm" onClick={addAcademic}>
                        <Plus className="h-4 w-4" /> Add
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {academicAllocations.map((row, idx) => (
                        <div key={row.id} className="rounded border p-3">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">Record {idx + 1}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeAcademic(row.id)}
                              disabled={academicAllocations.length === 1}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Label>Academic Year</Label>
                              <Select
                                value={row.academicYear}
                                onValueChange={(v) => updateAcademic(row.id, { academicYear: v })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select academic year" />
                                </SelectTrigger>
                                <SelectContent>
                                  {ACADEMIC_YEAR_OPTIONS.map((y) => (
                                    <SelectItem key={y} value={y}>
                                      {y}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Board</Label>
                              <Select
                                value={row.board}
                                onValueChange={(v) => updateAcademic(row.id, { board: v })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select board" />
                                </SelectTrigger>
                                <SelectContent>
                                  {BOARD_OPTIONS.map((b) => (
                                    <SelectItem key={b} value={b}>
                                      {b}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Classes</Label>
                              <div className="mb-2 flex flex-wrap gap-2">
                                {row.classes
                                  .split(",")
                                  .map((c) => c.trim())
                                  .filter(Boolean)
                                  .map((c) => (
                                    <Badge key={c} variant="secondary" className="gap-1">
                                      {c}
                                      <button
                                        type="button"
                                        onClick={() => toggleAcademicClass(row.id, c)}
                                        className="ml-1"
                                      >
                                        <X className="h-3 w-3" />
                                      </button>
                                    </Badge>
                                  ))}
                              </div>
                              <Select onValueChange={(v) => toggleAcademicClass(row.id, v)}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Add a class" />
                                </SelectTrigger>
                                <SelectContent>
                                  {CLASS_OPTIONS.map((c) => (
                                    <SelectItem key={c} value={c}>
                                      {row.classes
                                        .split(",")
                                        .map((x) => x.trim())
                                        .includes(c)
                                        ? "✓ "
                                        : ""}
                                      {c}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Subjects</Label>
                              <div className="mb-2 flex flex-wrap gap-2">
                                {row.subjects
                                  .split(",")
                                  .map((s) => s.trim())
                                  .filter(Boolean)
                                  .map((s) => (
                                    <Badge key={s} variant="secondary" className="gap-1">
                                      {s}
                                      <button
                                        type="button"
                                        onClick={() => toggleAcademicSubject(row.id, s)}
                                        className="ml-1"
                                      >
                                        <X className="h-3 w-3" />
                                      </button>
                                    </Badge>
                                  ))}
                              </div>
                              <Select onValueChange={(v) => toggleAcademicSubject(row.id, v)}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Add a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                  {ACADEMIC_ALLOCATION_SUBJECT_OPTIONS.map((s) => (
                                    <SelectItem key={s} value={s}>
                                      {row.subjects
                                        .split(",")
                                        .map((x) => x.trim())
                                        .includes(s)
                                        ? "✓ "
                                        : ""}
                                      {s}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Class Teacher Assignment</Label>
                              <Select
                                value={row.classTeacherAssignment}
                                onValueChange={(v) =>
                                  updateAcademic(row.id, { classTeacherAssignment: v })
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select class" />
                                </SelectTrigger>
                                <SelectContent>
                                  {CLASS_OPTIONS.map((c) => (
                                    <SelectItem key={c} value={c}>
                                      {c}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>
                    Cancel
                  </Button>
                  <Button onClick={handleSubmit} disabled={saving || hasExperienceDateError}>
                    {saving ? "Saving…" : editingTeacherId ? "Update Teacher" : "Save Teacher"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        }
      />

      <div className="mb-4 flex items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search teacher, department, subject…"
            className="pl-9"
          />
        </div>
      </div>

      {/* ---------------- Teachers Table ---------------- */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>S.No</TableHead>
                <TableHead>Photo</TableHead>
                <TableHead>Emp ID</TableHead>
                <TableHead>Teacher Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Teacher Type</TableHead>
                <TableHead>Classes</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Branch</TableHead>
                <TableHead>Mobile No</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((t, idx) => (
                <TableRow key={t.id}>
                  <TableCell className="text-xs text-muted-foreground">{idx + 1}</TableCell>
                  <TableCell>
                    {t.photoUrl ? (
                      <img
                        src={t.photoUrl}
                        alt={t.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                        {t.name
                          .split(" ")
                          .map((p) => p[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-mono text-xs">{t.employeeId}</TableCell>
                  <TableCell className="font-mono text-xs">{t.teacherCode}</TableCell>
                  <TableCell className="font-medium whitespace-nowrap">
                    {t.name}
                    {t.isClassTeacher ? (
                      <Badge variant="outline" className="ml-2 text-[10px]">
                        CT · {t.classTeacherOf}
                      </Badge>
                    ) : null}
                  </TableCell>
                  <TableCell className="text-xs">{t.teacherType || "—"}</TableCell>
                  <TableCell className="text-xs">{t.classes.join(", ") || "—"}</TableCell>
                  <TableCell>{t.designation}</TableCell>
                  <TableCell className="text-xs">{t.subjects.join(", ")}</TableCell>
                  <TableCell className="text-xs">{t.branch || "—"}</TableCell>
                  <TableCell className="text-xs">{t.mobile || "—"}</TableCell>
                  <TableCell>
                    <StatusDots status={t.status} onChange={(next) => changeStatus(t.id, next)} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => setViewingTeacherId(t.id)}>
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* ---------------- View-only Teacher Dialog ---------------- */}
      <Dialog open={!!viewingTeacherId} onOpenChange={(v) => !v && setViewingTeacherId(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Teacher Details</DialogTitle>
          </DialogHeader>

          {viewingTeacher ? (
            <div className="space-y-6 py-2">
              <div className="flex items-center gap-4">
                {viewingTeacher.photoUrl ? (
                  <img
                    src={viewingTeacher.photoUrl}
                    alt={viewingTeacher.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-lg font-medium text-muted-foreground">
                    {viewingTeacher.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="text-lg font-semibold">{viewingTeacher.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {viewingTeacher.employeeId} · {viewingTeacher.teacherCode}
                  </div>
                </div>
              </div>

              <section>
                <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Identity</h3>
                <ViewGrid
                  rows={[
                    ["Date of Birth", viewingTeacher.dob],
                    ["Gender", viewingTeacher.gender],
                    ["Blood Group", viewingTeacher.bloodGroup],
                    ["Mobile", viewingTeacher.mobile],
                    ["Email", viewingTeacher.email],
                    ["Subjects", viewingTeacher.subjects?.join(", ")],
                  ]}
                />
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Employment</h3>
                <ViewGrid
                  rows={[
                    ["School", viewingTeacher.school],
                    ["Branch", viewingTeacher.branch],
                    ["Department", viewingTeacher.department],
                    ["Designation", viewingTeacher.designation],
                    ["Teacher Type", viewingTeacher.teacherType],
                    ["Employment Type", viewingTeacher.employmentType],
                    ["Joining Date", viewingTeacher.joiningDate],
                    ["Reporting Manager", viewingTeacher.reportingManager],
                  ]}
                />
              </section>

              {viewingTeacher.qualifications && viewingTeacher.qualifications.length > 0 ? (
                <section>
                  <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
                    Qualification
                  </h3>
                  <div className="space-y-2">
                    {viewingTeacher.qualifications.map(
                      (
                        q: {
                          degree: string;
                          institution: string;
                          yearOfPassing: string;
                          percentage: string;
                        },
                        i: number,
                      ) => (
                        <div key={i} className="rounded border p-2 text-sm">
                          {q.degree} — {q.institution} ({q.yearOfPassing}, {q.percentage})
                        </div>
                      ),
                    )}
                  </div>
                </section>
              ) : null}

              {viewingTeacher.experiences && viewingTeacher.experiences.length > 0 ? (
                <section>
                  <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Experience</h3>
                  <div className="space-y-2">
                    {viewingTeacher.experiences.map(
                      (
                        e: {
                          organization: string;
                          designation: string;
                          fromDate: string;
                          toDate: string;
                        },
                        i: number,
                      ) => (
                        <div key={i} className="rounded border p-2 text-sm">
                          {e.designation} at {e.organization} ({e.fromDate} – {e.toDate})
                        </div>
                      ),
                    )}
                  </div>
                </section>
              ) : null}

              {viewingTeacher.academicAllocations &&
              viewingTeacher.academicAllocations.length > 0 ? (
                <section>
                  <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
                    Academic Allocation
                  </h3>
                  <div className="space-y-2">
                    {viewingTeacher.academicAllocations.map(
                      (
                        a: {
                          academicYear: string;
                          board: string;
                          classes: string;
                          sections: string;
                          subjects: string;
                          classTeacherAssignment: string;
                        },
                        i: number,
                      ) => (
                        <div key={i} className="rounded border p-2 text-sm">
                          {a.academicYear} · {a.board} · Classes {a.classes} · Sections {a.sections}{" "}
                          · {a.subjects}
                          {a.classTeacherAssignment ? ` · CT of ${a.classTeacherAssignment}` : ""}
                        </div>
                      ),
                    )}
                  </div>
                </section>
              ) : null}
            </div>
          ) : null}

          <DialogFooter className="gap-2 sm:justify-between">
            <Button
              variant="outline"
              className="text-red-500 hover:bg-red-50 hover:text-red-600"
              onClick={() => {
                if (!viewingTeacher) return;
                setDeleteTeacherId(viewingTeacher.id);
                setViewingTeacherId(null);
              }}
            >
              <Trash2 className="h-4 w-4" /> Delete
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setViewingTeacherId(null)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  if (!viewingTeacher) return;
                  setViewingTeacherId(null);
                  openEditDialog(viewingTeacher);
                }}
              >
                <Pencil className="h-4 w-4" /> Edit
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ---------------- Delete Confirmation Dialog ---------------- */}
      <Dialog open={!!deleteTeacherId} onOpenChange={(v) => !v && setDeleteTeacherId(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Teacher?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This will permanently remove{" "}
            <span className="font-medium text-foreground">
              {teachers.find((t) => t.id === deleteTeacherId)?.name}
            </span>{" "}
            from the Teachers list. This action cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTeacherId(null)}>
              Cancel
            </Button>
            <Button
              className="bg-red-600 text-white hover:bg-red-700"
              onClick={handleDeleteConfirmed}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** Read-only label/value grid used inside the View dialog */
function ViewGrid({ rows }: { rows: [string, string | undefined][] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {rows.map(([label, value]) => (
        <div key={label}>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="text-sm">{value || "—"}</div>
        </div>
      ))}
    </div>
  );
}
