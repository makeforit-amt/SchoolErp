// Unified in-memory ERP store with subscribe/useSync pattern.
// Seeds from mock-data and erp-data on first import; mutations
// re-broadcast so every list/detail view updates in place.
// Persistence layer is intentionally abstracted — swap with real
// server calls without touching UI components.

import { useSyncExternalStore } from "react";
import {
  students as seedStudents,
  feeInvoices as seedInvoices,
  type Student,
  type FeeInvoice,
} from "./mock-data";
import {
  teachers as seedTeachers,
  employees as seedEmployees,
  parents as seedParents,
  type Teacher,
  type Employee,
  type Parent,
} from "./erp-data";

// ---------- Extended types ----------
export type EmploymentStatus =
  | "Active"
  | "Inactive"
  | "On Leave"
  | "Resigned"
  | "Retired"
  | "Terminated";

export type StatusChange = {
  entityType: "student" | "teacher" | "employee";
  entityId: string;
  from: string;
  to: string;
  reason?: string;
  remarks?: string;
  effectiveDate: string;
  at: string;
};

export type TeacherAllocation = {
  id: string;
  teacherId: string;
  className: string;
  section: string;
  subject: string;
  periodsPerWeek: number;
  priority: "High" | "Normal" | "Low";
};

export type FeeReceipt = {
  id: string;
  studentId: string;
  invoiceId?: string;
  term: string;
  amount: number;
  mode: "Cash" | "UPI" | "Card" | "Net Banking" | "Cheque" | "Gateway";
  reference?: string;
  at: string;
};

export type AuditEntry = {
  id: string;
  user: string;
  action: string;
  entity: string;
  entityId: string;
  oldValue?: string;
  newValue?: string;
  at: string;
};

// ---------- Store ----------
type State = {
  students: Student[];
  parents: Parent[];
  teachers: Teacher[];
  employees: Employee[];
  allocations: TeacherAllocation[];
  invoices: FeeInvoice[];
  receipts: FeeReceipt[];
  statusHistory: StatusChange[];
  audit: AuditEntry[];
};

let state: State = {
  students: [...seedStudents],
  parents: [...seedParents],
  teachers: [...seedTeachers],
  employees: [...seedEmployees],
  allocations: seedTeachers.slice(0, 8).flatMap((t, i) =>
    t.classes.map((c, ci) => {
      const [cls, sec] = c.split("-");
      return {
        id: `alloc-${t.id}-${ci}`,
        teacherId: t.id,
        className: cls,
        section: sec,
        subject: t.subjects[0] ?? "General",
        periodsPerWeek: 5 + (i % 3),
        priority: (["High", "Normal", "Low"] as const)[i % 3],
      };
    }),
  ),
  invoices: [...seedInvoices],
  receipts: [],
  statusHistory: [],
  audit: [],
};

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

function useSlice<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  );
}

// ---------- Utilities ----------
function nextId(prefix: string, existing: { id: string }[]) {
  const n = existing.length + 1;
  return `${prefix}-${String(n).padStart(4, "0")}`;
}

function audit(entry: Omit<AuditEntry, "id" | "at" | "user">) {
  state.audit.unshift({
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    user: "current-user",
    at: new Date().toISOString(),
    ...entry,
  });
}

// ---------- Students ----------
export type NewStudentInput = {
  academicYear: string;
  school: string;
  branch: string;
  entryType: "New Admission" | "Existing Student" | "Transfer In" | "Migration Import";
  admissionNo?: string;
  emisNumber?: string;
  currentRollNo: string;
  previousRollNo?: string;
  previousClass?: string;
  previousSection?: string;
  previousSchool?: string;
  previousAdmissionNo?: string;
  tcDetails?: string;
  legacyStudentId?: string;
  legacyAdmissionNo?: string;
  migrationSource?: string;
  className: string;
  section: string;
  board?: string;
  medium?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  displayName?: string;
  dob: string;
  gender: "Male" | "Female";
  bloodGroup: string;
  nationality?: string;
  motherTongue?: string;
  religion?: string;
  community?: string;
  scholarship?: string;
  mobile: string;
  email: string;
  address: string;
  transport: boolean;
  hostel?: boolean;
  medicalDetails?: string;
  // Parent
  fatherName?: string;
  fatherMobile?: string;
  fatherEmail?: string;
  fatherOccupation?: string;
  motherName?: string;
  motherMobile?: string;
  motherEmail?: string;
  motherOccupation?: string;
  guardianName?: string;
  guardianRelation?: string;
  guardianMobile?: string;
  primaryContact?: "Father" | "Mother" | "Guardian";
};

export const studentRepo = {
  useAll: () => useSlice((s) => s.students),
  find: (id: string) => state.students.find((s) => s.id === id),
  isRollNoUnique(input: {
    academicYear: string; school: string; branch: string;
    className: string; section: string; rollNo: string; excludeId?: string;
  }) {
    return !state.students.some(
      (s) =>
        s.className === input.className &&
        s.section === input.section &&
        s.rollNo === input.rollNo &&
        s.id !== input.excludeId,
    );
  },
  create(input: NewStudentInput): Student {
    const id = nextId("stu", state.students);
    const admissionNo = input.admissionNo?.trim() ||
      `ADM${new Date().getFullYear()}${String(state.students.length + 1).padStart(4, "0")}`;
    const name = [input.firstName, input.middleName, input.lastName].filter(Boolean).join(" ");
    const student: Student = {
      id,
      admissionNo,
      rollNo: input.currentRollNo,
      name,
      gender: input.gender,
      className: input.className,
      section: input.section,
      dob: input.dob,
      guardianName:
        input.primaryContact === "Mother" ? (input.motherName || "") :
        input.primaryContact === "Guardian" ? (input.guardianName || "") :
        (input.fatherName || input.guardianName || ""),
      phone: input.mobile,
      email: input.email,
      address: input.address,
      bloodGroup: input.bloodGroup,
      admissionDate: new Date().toISOString().slice(0, 10),
      status: "Active",
      transport: input.transport,
      feeStatus: "Due",
    };
    state.students = [student, ...state.students];

    // Create linked parent record when father/mother/guardian details provided
    const primary =
      input.primaryContact === "Mother" ? input.motherName :
      input.primaryContact === "Guardian" ? input.guardianName :
      input.fatherName;
    if (primary) {
      const parent: Parent = {
        id: nextId("par", state.parents),
        name: primary,
        relationship: input.primaryContact === "Mother" ? "Mother" : input.primaryContact === "Guardian" ? "Guardian" : "Father",
        mobile:
          input.primaryContact === "Mother" ? (input.motherMobile || "") :
          input.primaryContact === "Guardian" ? (input.guardianMobile || "") :
          (input.fatherMobile || ""),
        email:
          input.primaryContact === "Mother" ? (input.motherEmail || "") :
          input.primaryContact === "Guardian" ? "" :
          (input.fatherEmail || ""),
        occupation:
          input.primaryContact === "Mother" ? (input.motherOccupation || "") :
          input.primaryContact === "Guardian" ? "" :
          (input.fatherOccupation || ""),
        qualification: "",
        address: input.address,
        portalActive: false,
        childrenIds: [id],
      };
      state.parents = [parent, ...state.parents];
    }

    // Seed an admission fee invoice so /fees redirect has context
    const invoice: FeeInvoice = {
      id: `inv-${id}-adm`,
      studentId: id,
      term: "Admission Fee",
      amount: 25000,
      paid: 0,
      dueDate: new Date().toISOString().slice(0, 10),
      status: "Due",
    };
    state.invoices = [invoice, ...state.invoices];

    audit({ action: "Student Created", entity: "student", entityId: id, newValue: name });
    emit();
    return student;
  },
  setStatus(id: string, status: Student["status"], meta?: { reason?: string; remarks?: string; effectiveDate?: string }) {
    const s = state.students.find((x) => x.id === id);
    if (!s) return;
    const from = s.status;
    s.status = status;
    state.students = [...state.students];
    state.statusHistory = [
      {
        entityType: "student", entityId: id, from, to: status,
        reason: meta?.reason, remarks: meta?.remarks,
        effectiveDate: meta?.effectiveDate || new Date().toISOString().slice(0, 10),
        at: new Date().toISOString(),
      },
      ...state.statusHistory,
    ];
    audit({ action: `Student ${status === "Active" ? "Activated" : "Inactivated"}`, entity: "student", entityId: id, oldValue: from, newValue: status });
    emit();
  },
};

// ---------- Teachers ----------
export type NewTeacherInput = {
  employeeId?: string;
  teacherCode?: string;
  createLogin: boolean;
  userId?: string;
  username?: string;
  name: string;
  gender: "Male" | "Female";
  dob: string;
  bloodGroup: string;
  mobile: string;
  email: string;
  address?: string;
  department: string;
  designation: string;
  joiningDate: string;
  qualification: string;
  experienceYears: number;
  academicYear: string;
  school: string;
  branch: string;
  board?: string;
  teacherType?: string;
  maxPeriodsPerDay: number;
  maxPeriodsPerWeek: number;
  minFreePeriods: number;
  isClassTeacher: boolean;
  classTeacherOf?: string;
  allocations: Array<Omit<TeacherAllocation, "id" | "teacherId">>;
};

export const teacherRepo = {
  useAll: () => useSlice((s) => s.teachers),
  find: (id: string) => state.teachers.find((t) => t.id === id),
  create(input: NewTeacherInput): Teacher {
    const id = nextId("tch", state.teachers);
    const employeeId = input.employeeId?.trim() || `EMP${String(state.teachers.length + 200).padStart(4, "0")}`;
    const t: Teacher = {
      id,
      employeeId,
      name: input.name,
      gender: input.gender,
      department: input.department,
      designation: input.designation,
      subjects: Array.from(new Set(input.allocations.map((a) => a.subject))),
      classes: Array.from(new Set(input.allocations.map((a) => `${a.className}-${a.section}`))),
      isClassTeacher: input.isClassTeacher,
      classTeacherOf: input.classTeacherOf,
      qualification: input.qualification,
      experienceYears: input.experienceYears,
      workloadPerWeek: input.allocations.reduce((s, a) => s + a.periodsPerWeek, 0),
      attendancePct: 100,
      mobile: input.mobile,
      email: input.email,
      status: "Active",
      joinDate: input.joiningDate,
    };
    state.teachers = [t, ...state.teachers];
    state.allocations = [
      ...input.allocations.map((a, i) => ({
        ...a,
        id: `alloc-${id}-${i}`,
        teacherId: id,
      })),
      ...state.allocations,
    ];
    // Mirror as employee record for HR
    state.employees = [
      {
        id: `emp-tch-${id}`,
        employeeId,
        name: input.name,
        category: "Teaching",
        department: input.department,
        designation: input.designation,
        branch: input.branch,
        shift: "General",
        status: "Active",
        attendancePct: 100,
        joinDate: input.joiningDate,
        mobile: input.mobile,
      },
      ...state.employees,
    ];
    audit({ action: "Teacher Created", entity: "teacher", entityId: id, newValue: input.name });
    emit();
    return t;
  },
  setStatus(id: string, status: EmploymentStatus, meta?: { reason?: string; remarks?: string }) {
    const t = state.teachers.find((x) => x.id === id);
    if (!t) return;
    const from = t.status;
    // Persist Resigned as inactive but never delete
    t.status = status === "Active" ? "Active" : status === "On Leave" ? "On Leave" : "Inactive";
    state.teachers = [...state.teachers];
    state.statusHistory = [{
      entityType: "teacher", entityId: id, from, to: status,
      reason: meta?.reason, remarks: meta?.remarks,
      effectiveDate: new Date().toISOString().slice(0, 10),
      at: new Date().toISOString(),
    }, ...state.statusHistory];
    audit({ action: `Teacher ${status}`, entity: "teacher", entityId: id, oldValue: from, newValue: status });
    emit();
  },
};

// ---------- Allocations ----------
export const allocationRepo = {
  useAll: () => useSlice((s) => s.allocations),
  useByTeacher: (teacherId: string) =>
    useSlice((s) => s.allocations.filter((a) => a.teacherId === teacherId)),
  useByClass: (className: string, section: string) =>
    useSlice((s) => s.allocations.filter((a) => a.className === className && a.section === section)),
};

// ---------- Employees ----------
export type NewEmployeeInput = {
  employeeId?: string;
  employeeCode?: string;
  salutation?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  displayName?: string;
  dob: string;
  gender: "Male" | "Female";
  bloodGroup: string;
  nationality?: string;
  maritalStatus?: string;
  createLogin: boolean;
  userId?: string;
  username?: string;
  loginEmail?: string;
  tempPassword?: string;
  forcePasswordChange?: boolean;
  sendCredentials?: boolean;
  school: string;
  branch: string;
  department: string;
  designation: string;
  category: Employee["category"];
  employmentType?: string;
  joiningDate: string;
  probationEndDate?: string;
  confirmationDate?: string;
  reportingManager?: string;
  workLocation?: string;
  shift: Employee["shift"];
  personalMobile: string;
  officialMobile?: string;
  personalEmail: string;
  officialEmail?: string;
  emergencyContact?: string;
  currentAddress?: string;
  permanentAddress?: string;
  aadhaar?: string;
  pan?: string;
  bankAccountHolder?: string;
  bankName?: string;
  bankAccountNumber?: string;
  ifsc?: string;
  upiId?: string;
  basic?: number;
  hra?: number;
  da?: number;
  qualifications: Array<{
    qualification: string; degree?: string; specialization?: string;
    institution?: string; university?: string; year?: string; percentage?: string;
  }>;
  experience: Array<{
    organization: string; designation?: string; from?: string; to?: string;
    years?: string; reason?: string;
  }>;
};

export const employeeRepo = {
  useAll: () => useSlice((s) => s.employees),
  find: (id: string) => state.employees.find((e) => e.id === id),
  create(input: NewEmployeeInput): Employee {
    const id = nextId("emp", state.employees);
    const employeeId = input.employeeId?.trim() || `EMP${String(state.employees.length + 700).padStart(4, "0")}`;
    const name = [input.salutation, input.firstName, input.middleName, input.lastName].filter(Boolean).join(" ");
    const e: Employee = {
      id,
      employeeId,
      name,
      category: input.category,
      department: input.department,
      designation: input.designation,
      branch: input.branch,
      shift: input.shift,
      status: "Active",
      attendancePct: 100,
      joinDate: input.joiningDate,
      mobile: input.personalMobile,
    };
    state.employees = [e, ...state.employees];
    audit({ action: "Employee Created", entity: "employee", entityId: id, newValue: name });
    emit();
    return e;
  },
  setStatus(id: string, status: EmploymentStatus, meta?: { reason?: string; remarks?: string }) {
    const e = state.employees.find((x) => x.id === id);
    if (!e) return;
    const from = e.status;
    e.status = status === "Active" ? "Active" : status === "On Leave" ? "On Leave" : "Inactive";
    state.employees = [...state.employees];
    state.statusHistory = [{
      entityType: "employee", entityId: id, from, to: status,
      reason: meta?.reason, remarks: meta?.remarks,
      effectiveDate: new Date().toISOString().slice(0, 10),
      at: new Date().toISOString(),
    }, ...state.statusHistory];
    audit({ action: `Employee ${status}`, entity: "employee", entityId: id, oldValue: from, newValue: status });
    emit();
  },
};

// ---------- Fees ----------
export const feeRepo = {
  useByStudent: (studentId: string) =>
    useSlice((s) => s.invoices.filter((i) => i.studentId === studentId)),
  useReceiptsByStudent: (studentId: string) =>
    useSlice((s) => s.receipts.filter((r) => r.studentId === studentId)),
  collect(input: { studentId: string; invoiceId?: string; term: string; amount: number; mode: FeeReceipt["mode"]; reference?: string }): FeeReceipt {
    const receipt: FeeReceipt = {
      id: `rcp-${Date.now()}`,
      studentId: input.studentId,
      invoiceId: input.invoiceId,
      term: input.term,
      amount: input.amount,
      mode: input.mode,
      reference: input.reference,
      at: new Date().toISOString(),
    };
    state.receipts = [receipt, ...state.receipts];
    if (input.invoiceId) {
      const inv = state.invoices.find((i) => i.id === input.invoiceId);
      if (inv) {
        inv.paid = Math.min(inv.amount, inv.paid + input.amount);
        inv.status = inv.paid >= inv.amount ? "Paid" : inv.paid > 0 ? "Partial" : "Due";
        state.invoices = [...state.invoices];
      }
    }
    // Update student fee status roll-up
    const stu = state.students.find((s) => s.id === input.studentId);
    if (stu) {
      const invs = state.invoices.filter((i) => i.studentId === stu.id);
      const anyDue = invs.some((i) => i.status !== "Paid");
      const anyPaid = invs.some((i) => i.paid > 0);
      stu.feeStatus = !anyDue ? "Paid" : anyPaid ? "Partial" : "Due";
      state.students = [...state.students];
    }
    audit({ action: "Fee Collected", entity: "student", entityId: input.studentId, newValue: `₹${input.amount} · ${input.term}` });
    emit();
    return receipt;
  },
};

// ---------- Audit ----------
export const auditRepo = {
  useAll: () => useSlice((s) => s.audit),
};

// ---------- Master lists ----------
export const masterOptions = {
  academicYears: ["2024-25", "2025-26", "2026-27"],
  schools: ["AVT NOVA Main", "AVT NOVA Junior", "AVT NOVA Senior"],
  branches: ["Main Campus", "North Campus", "South Campus"],
  boards: ["CBSE", "ICSE", "State Board", "IB", "Cambridge"],
  mediums: ["English", "Tamil", "Hindi"],
  classes: ["Nursery","LKG","UKG","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],
  sections: ["A", "B", "C", "D"],
  subjects: [
    "Mathematics", "English Language", "English Literature", "Physics", "Chemistry",
    "Biology", "General Science", "Hindi", "Tamil", "Sanskrit", "French",
    "History", "Civics", "Geography", "Economics", "Computer Science",
    "Physical Education", "Music", "Painting",
  ],
  departments: ["Mathematics", "Science", "English", "Social Studies", "Languages", "Computer Science", "Physical Education", "Arts", "Administration", "Finance", "Transport", "Library"],
  designations: ["PGT", "TGT", "PRT", "HOD", "Vice Principal", "Principal", "Coordinator"],
  categories: ["Teaching", "Non-Teaching", "Admin", "Accounts", "Transport", "Library", "Support"] as const,
  shifts: ["Morning", "General", "Evening"] as const,
  bloodGroups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"],
  entryTypes: ["New Admission", "Existing Student", "Transfer In", "Migration Import"] as const,
  inactiveReasons: ["Resigned", "Terminated", "Retired", "Long Leave", "Duplicate", "Other"],
};
