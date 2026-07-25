// Unified in-memory ERP store with subscribe/useSync pattern.
// Seeds from mock-data and erp-data on first import; mutations
// re-broadcast so every list/detail view updates in place.
// Persistence layer is intentionally abstracted — swap with real
// server calls without touching UI components.

import { useMemo, useSyncExternalStore } from "react";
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
  type Gender,
  type Teacher,
  type TeacherStatus,
  type Employee,
  type Parent,
} from "./erp-data";

// ---------- Extended types ----------
export type EmploymentStatus =
  "Active" | "Inactive" | "On Leave" | "Resigned" | "Retired" | "Terminated";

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

function createSeedState(): State {
  return {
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
}

const isServer = typeof window === "undefined";

// `const`: the container is never replaced. Mutators swap the individual slice
// arrays (`state.students = [...]`) so each slice gets a fresh identity that
// useSyncExternalStore can detect, while the container reference stays stable.
const state: State = createSeedState();

/**
 * `state` is module scope, so on a long-lived server process it is shared by
 * every concurrent SSR request and every tenant. A server-side mutation would
 * therefore bleed into unrelated users' responses (and survive until restart).
 *
 * Every mutation in this store originates from a browser event handler, so
 * refusing to mutate during SSR costs nothing and makes the leak impossible.
 * Remove this guard only when the store is replaced by per-request server
 * calls — see docs/BACKEND-SETUP.md.
 */
function assertClientMutation(op: string): void {
  if (isServer) {
    throw new Error(
      `erp-store: ${op}() was called during server rendering. This store is a ` +
        `module-level singleton shared across all concurrent SSR requests, so a ` +
        `server-side mutation would leak into other users' responses. Mutations ` +
        `must run in client event handlers.`,
    );
  }
}

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/**
 * Reads a slice of the store.
 *
 * The selector MUST return a referentially stable value — every mutator swaps
 * the whole array it touches, so returning `s.someArray` is stable, but
 * returning `s.someArray.filter(...)` builds a fresh array on every call and
 * `useSyncExternalStore` would then see a changed snapshot forever ("The
 * result of getSnapshot should be cached to avoid an infinite loop").
 * Derive filtered/mapped views with `useMemo` in the caller instead.
 */
function useSlice<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  );
}

// ---------- Utilities ----------

/**
 * Next sequential id for a prefix. Derived from the highest existing suffix,
 * not the array length — length-based ids collide as soon as a record is
 * removed, or when seeded ids are not a dense 1..n range.
 */
function nextId(prefix: string, existing: { id: string }[]) {
  let max = 0;
  for (const { id } of existing) {
    if (!id.startsWith(`${prefix}-`)) continue;
    const n = Number.parseInt(id.slice(prefix.length + 1), 10);
    if (Number.isFinite(n) && n > max) max = n;
  }
  return `${prefix}-${String(max + 1).padStart(4, "0")}`;
}

/**
 * Next sequential business code (admission no, employee id) for a numeric
 * suffix after `prefix`. Same rationale as `nextId` — never use array length.
 */
function nextCode(
  prefix: string,
  existing: string[],
  width = 4,
  from = 1,
): string {
  let max = from - 1;
  for (const code of existing) {
    if (!code?.startsWith(prefix)) continue;
    const n = Number.parseInt(code.slice(prefix.length), 10);
    if (Number.isFinite(n) && n > max) max = n;
  }
  return `${prefix}${String(max + 1).padStart(width, "0")}`;
}

/**
 * Rounds to whole paise. Money must never accumulate binary-float drift:
 * 0.1 + 0.2 === 0.30000000000000004, and repeated part-payments make an
 * invoice that is fully paid never satisfy `paid >= amount`.
 */
function money(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Max audit entries kept in memory — the trail is unbounded otherwise. */
const AUDIT_LIMIT = 500;

function audit(entry: Omit<AuditEntry, "id" | "at" | "user">) {
  // Reassign (not unshift) — `auditRepo.useAll()` selects `s.audit`, so
  // mutating in place leaves the reference unchanged and React never re-renders.
  state.audit = [
    {
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      user: "current-user",
      at: new Date().toISOString(),
      ...entry,
    },
    ...state.audit,
  ].slice(0, AUDIT_LIMIT);
}

// ---------- Students ----------
export type NewStudentInput = {
  academicYear: string;
  school: string;
  branch: string;
  entryType:
    "New Admission" | "Existing Student" | "Transfer In" | "Migration Import";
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
  /** Students matching a set of ids, in store order. Safe in route loaders. */
  findMany: (ids: readonly string[]) => state.students.filter((s) => ids.includes(s.id)),
  isRollNoUnique(input: {
    academicYear: string;
    school: string;
    branch: string;
    className: string;
    section: string;
    rollNo: string;
    excludeId?: string;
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
    assertClientMutation("studentRepo.create");
    const id = nextId("stu", state.students);
    const admissionPrefix = `ADM${new Date().getFullYear()}`;
    const admissionNo =
      input.admissionNo?.trim() ||
      nextCode(
        admissionPrefix,
        state.students.map((s) => s.admissionNo),
      );
    const name = [input.firstName, input.middleName, input.lastName]
      .filter(Boolean)
      .join(" ");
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
        input.primaryContact === "Mother"
          ? input.motherName || ""
          : input.primaryContact === "Guardian"
            ? input.guardianName || ""
            : input.fatherName || input.guardianName || "",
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
      input.primaryContact === "Mother"
        ? input.motherName
        : input.primaryContact === "Guardian"
          ? input.guardianName
          : input.fatherName;
    if (primary) {
      const parent: Parent = {
        id: nextId("par", state.parents),
        name: primary,
        relationship:
          input.primaryContact === "Mother"
            ? "Mother"
            : input.primaryContact === "Guardian"
              ? "Guardian"
              : "Father",
        mobile:
          input.primaryContact === "Mother"
            ? input.motherMobile || ""
            : input.primaryContact === "Guardian"
              ? input.guardianMobile || ""
              : input.fatherMobile || "",
        email:
          input.primaryContact === "Mother"
            ? input.motherEmail || ""
            : input.primaryContact === "Guardian"
              ? ""
              : input.fatherEmail || "",
        occupation:
          input.primaryContact === "Mother"
            ? input.motherOccupation || ""
            : input.primaryContact === "Guardian"
              ? ""
              : input.fatherOccupation || "",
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

    audit({
      action: "Student Created",
      entity: "student",
      entityId: id,
      newValue: name,
    });
    emit();
    return student;
  },
  setStatus(
    id: string,
    status: Student["status"],
    meta?: { reason?: string; remarks?: string; effectiveDate?: string },
  ) {
    assertClientMutation("studentRepo.setStatus");
    const s = state.students.find((x) => x.id === id);
    if (!s) return;
    const from = s.status;
    // Replace the record instead of mutating it in place — an in-place write is
    // visible to consumers before `emit()` and can tear under concurrent render.
    state.students = state.students.map((x) =>
      x.id === id ? { ...x, status } : x,
    );
    state.statusHistory = [
      {
        entityType: "student",
        entityId: id,
        from,
        to: status,
        reason: meta?.reason,
        remarks: meta?.remarks,
        effectiveDate:
          meta?.effectiveDate || new Date().toISOString().slice(0, 10),
        at: new Date().toISOString(),
      },
      ...state.statusHistory,
    ];
    audit({
      action: `Student ${status === "Active" ? "Activated" : "Inactivated"}`,
      entity: "student",
      entityId: id,
      oldValue: from,
      newValue: status,
    });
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
  gender: Gender;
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

/**
 * Full HR profile payload used by the teachers screen. `qualification`,
 * `experienceYears` and `joinDate` are derived on save, so callers submitting a
 * full profile do not have to supply them.
 */
export type TeacherProfileInput = Omit<
  Teacher,
  "id" | "qualification" | "experienceYears" | "joinDate"
> &
  Partial<Pick<Teacher, "qualification" | "experienceYears" | "joinDate">>;

/** Primary qualification = first row with a degree filled in. */
function derivePrimaryQualification(rows: Teacher["qualifications"]): string {
  return rows?.find((q) => q.degree.trim())?.degree.trim() ?? "";
}

/** Total experience in years, summed across valid date ranges. */
function deriveExperienceYears(rows: Teacher["experiences"]): number {
  if (!rows?.length) return 0;
  let months = 0;
  for (const row of rows) {
    if (!row.fromDate || !row.toDate) continue;
    const from = new Date(row.fromDate);
    const to = new Date(row.toDate);
    if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime()) || to < from)
      continue;
    months +=
      (to.getFullYear() - from.getFullYear()) * 12 +
      (to.getMonth() - from.getMonth());
  }
  return Math.max(0, Math.round((months / 12) * 10) / 10);
}

/**
 * Strips the plaintext password before the login account is persisted. The
 * temp password is only needed to hand to the user at creation time; keeping it
 * in the store would put a credential in client memory (and in any state dump).
 */
function sanitizeLogin(
  account: Teacher["loginAccount"],
): Teacher["loginAccount"] {
  if (!account) return null;
  const { password: _password, ...rest } = account;
  return rest;
}

/** Discriminates the timetable-allocation payload from the full HR profile. */
function isAllocationInput(
  input: NewTeacherInput | TeacherProfileInput,
): input is NewTeacherInput {
  return Array.isArray((input as NewTeacherInput).allocations);
}

export const teacherRepo = {
  useAll: () => useSlice((s) => s.teachers),
  find: (id: string) => state.teachers.find((t) => t.id === id),

  create(input: NewTeacherInput | TeacherProfileInput): Teacher {
    assertClientMutation("teacherRepo.create");
    return isAllocationInput(input)
      ? createFromAllocations(input)
      : createFromProfile(input);
  },

  /** Applies a partial HR-profile patch. Returns null when `id` is unknown. */
  update(id: string, patch: Partial<TeacherProfileInput>): Teacher | null {
    assertClientMutation("teacherRepo.update");
    const existing = state.teachers.find((t) => t.id === id);
    if (!existing) return null;

    const merged: Teacher = {
      ...existing,
      ...patch,
      id: existing.id,
      loginAccount:
        "loginAccount" in patch
          ? sanitizeLogin(patch.loginAccount)
          : existing.loginAccount,
      joinDate: patch.joinDate ?? patch.joiningDate ?? existing.joinDate,
      qualification:
        patch.qualification ??
        derivePrimaryQualification(
          patch.qualifications ?? existing.qualifications,
        ) ??
        existing.qualification,
      experienceYears:
        patch.experienceYears ??
        (patch.experiences
          ? deriveExperienceYears(patch.experiences)
          : existing.experienceYears),
    };

    state.teachers = state.teachers.map((t) => (t.id === id ? merged : t));

    // Keep the mirrored HR row in step with the teacher record.
    state.employees = state.employees.map((e) =>
      e.employeeId === existing.employeeId
        ? {
            ...e,
            name: merged.name,
            department: merged.department,
            designation: merged.designation,
            mobile: merged.mobile,
            branch: merged.branch ?? e.branch,
          }
        : e,
    );

    audit({
      action: "Teacher Updated",
      entity: "teacher",
      entityId: id,
      oldValue: existing.name,
      newValue: merged.name,
    });
    emit();
    return merged;
  },

  /** Removes a teacher and their allocations. Returns false when `id` is unknown. */
  remove(id: string): boolean {
    assertClientMutation("teacherRepo.remove");
    const existing = state.teachers.find((t) => t.id === id);
    if (!existing) return false;

    state.teachers = state.teachers.filter((t) => t.id !== id);
    state.allocations = state.allocations.filter((a) => a.teacherId !== id);
    state.employees = state.employees.filter((e) => e.id !== `emp-tch-${id}`);

    audit({
      action: "Teacher Removed",
      entity: "teacher",
      entityId: id,
      oldValue: existing.name,
    });
    emit();
    return true;
  },

  setStatus(
    id: string,
    status: EmploymentStatus,
    meta?: { reason?: string; remarks?: string },
  ) {
    assertClientMutation("teacherRepo.setStatus");
    const existing = state.teachers.find((x) => x.id === id);
    if (!existing) return;
    const from = existing.status;
    // Resigned/Retired/Terminated all persist as Inactive — never deleted.
    const next: TeacherStatus =
      status === "Active"
        ? "Active"
        : status === "On Leave"
          ? "On Leave"
          : "Inactive";

    state.teachers = state.teachers.map((t) =>
      t.id === id ? { ...t, status: next } : t,
    );
    state.statusHistory = [
      {
        entityType: "teacher",
        entityId: id,
        from,
        to: status,
        reason: meta?.reason,
        remarks: meta?.remarks,
        effectiveDate: new Date().toISOString().slice(0, 10),
        at: new Date().toISOString(),
      },
      ...state.statusHistory,
    ];
    audit({
      action: `Teacher ${status}`,
      entity: "teacher",
      entityId: id,
      oldValue: from,
      newValue: status,
    });
    emit();
  },
};

/** Creates a teacher from the full HR profile form. */
function createFromProfile(input: TeacherProfileInput): Teacher {
  const id = nextId("tch", state.teachers);
  const employeeId =
    input.employeeId?.trim() ||
    nextCode(
      "EMP",
      state.teachers.map((t) => t.employeeId),
      4,
      201,
    );
  const joinDate =
    input.joinDate ??
    input.joiningDate ??
    new Date().toISOString().slice(0, 10);

  const teacher: Teacher = {
    ...input,
    id,
    employeeId,
    joinDate,
    loginAccount: sanitizeLogin(input.loginAccount),
    qualification:
      input.qualification ?? derivePrimaryQualification(input.qualifications),
    experienceYears:
      input.experienceYears ?? deriveExperienceYears(input.experiences),
  };

  state.teachers = [teacher, ...state.teachers];
  state.employees = [
    {
      id: `emp-tch-${id}`,
      employeeId,
      name: teacher.name,
      category: "Teaching",
      department: teacher.department,
      designation: teacher.designation,
      branch: teacher.branch || "Main Campus",
      shift: "General",
      status: teacher.status,
      attendancePct: teacher.attendancePct,
      joinDate,
      mobile: teacher.mobile,
    },
    ...state.employees,
  ];

  audit({
    action: "Teacher Created",
    entity: "teacher",
    entityId: id,
    newValue: teacher.name,
  });
  emit();
  return teacher;
}

/** Creates a teacher from the timetable-allocation form (`/teachers/new`). */
function createFromAllocations(input: NewTeacherInput): Teacher {
  const id = nextId("tch", state.teachers);
  const employeeId =
    input.employeeId?.trim() ||
    nextCode(
      "EMP",
      state.teachers.map((t) => t.employeeId),
      4,
      201,
    );
  const t: Teacher = {
    id,
    employeeId,
    name: input.name,
    gender: input.gender,
    department: input.department,
    designation: input.designation,
    subjects: Array.from(new Set(input.allocations.map((a) => a.subject))),
    classes: Array.from(
      new Set(input.allocations.map((a) => `${a.className}-${a.section}`)),
    ),
    isClassTeacher: input.isClassTeacher,
    classTeacherOf: input.classTeacherOf,
    qualification: input.qualification,
    experienceYears: input.experienceYears,
    workloadPerWeek: input.allocations.reduce(
      (s, a) => s + a.periodsPerWeek,
      0,
    ),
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
  audit({
    action: "Teacher Created",
    entity: "teacher",
    entityId: id,
    newValue: input.name,
  });
  emit();
  return t;
}

// ---------- Parents ----------
export const parentRepo = {
  useAll: () => useSlice((s) => s.parents),
  find: (id: string) => state.parents.find((p) => p.id === id),
  /** Guardians linked to a student. Non-hook: safe to call from route loaders. */
  forStudent: (studentId: string) =>
    state.parents.filter((p) => p.childrenIds.includes(studentId)),
};

// ---------- Allocations ----------
// NOTE: these hooks select the whole (referentially stable) array and derive
// the filtered view with useMemo. Filtering inside the selector would return a
// new array on every getSnapshot call and spin useSyncExternalStore forever.
export const allocationRepo = {
  useAll: () => useSlice((s) => s.allocations),
  useByTeacher: (teacherId: string) => {
    const all = useSlice((s) => s.allocations);
    return useMemo(
      () => all.filter((a) => a.teacherId === teacherId),
      [all, teacherId],
    );
  },
  useByClass: (className: string, section: string) => {
    const all = useSlice((s) => s.allocations);
    return useMemo(
      () =>
        all.filter((a) => a.className === className && a.section === section),
      [all, className, section],
    );
  },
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
  gender: Gender;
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
    qualification: string;
    degree?: string;
    specialization?: string;
    institution?: string;
    university?: string;
    year?: string;
    percentage?: string;
  }>;
  experience: Array<{
    organization: string;
    designation?: string;
    from?: string;
    to?: string;
    years?: string;
    reason?: string;
  }>;
};

export const employeeRepo = {
  useAll: () => useSlice((s) => s.employees),
  find: (id: string) => state.employees.find((e) => e.id === id),
  create(input: NewEmployeeInput): Employee {
    assertClientMutation("employeeRepo.create");
    const id = nextId("emp", state.employees);
    const employeeId =
      input.employeeId?.trim() ||
      nextCode(
        "EMP",
        state.employees.map((e) => e.employeeId),
        4,
        701,
      );
    const name = [
      input.salutation,
      input.firstName,
      input.middleName,
      input.lastName,
    ]
      .filter(Boolean)
      .join(" ");
    const e: Employee = {
      id,
      employeeId,
      userId: input.userId?.trim() || undefined,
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
    audit({
      action: "Employee Created",
      entity: "employee",
      entityId: id,
      newValue: name,
    });
    emit();
    return e;
  },
  setStatus(
    id: string,
    status: EmploymentStatus,
    meta?: { reason?: string; remarks?: string },
  ) {
    assertClientMutation("employeeRepo.setStatus");
    const e = state.employees.find((x) => x.id === id);
    if (!e) return;
    const from = e.status;
    const next: Employee["status"] =
      status === "Active"
        ? "Active"
        : status === "On Leave"
          ? "On Leave"
          : "Inactive";
    state.employees = state.employees.map((x) =>
      x.id === id ? { ...x, status: next } : x,
    );
    state.statusHistory = [
      {
        entityType: "employee",
        entityId: id,
        from,
        to: status,
        reason: meta?.reason,
        remarks: meta?.remarks,
        effectiveDate: new Date().toISOString().slice(0, 10),
        at: new Date().toISOString(),
      },
      ...state.statusHistory,
    ];
    audit({
      action: `Employee ${status}`,
      entity: "employee",
      entityId: id,
      oldValue: from,
      newValue: status,
    });
    emit();
  },
};

// ---------- Fees ----------
export const feeRepo = {
  /** Invoices for a student. Non-hook: safe to call from route loaders. */
  invoicesForStudent: (studentId: string) =>
    state.invoices.filter((i) => i.studentId === studentId),
  useByStudent: (studentId: string) => {
    const all = useSlice((s) => s.invoices);
    return useMemo(
      () => all.filter((i) => i.studentId === studentId),
      [all, studentId],
    );
  },
  useReceiptsByStudent: (studentId: string) => {
    const all = useSlice((s) => s.receipts);
    return useMemo(
      () => all.filter((r) => r.studentId === studentId),
      [all, studentId],
    );
  },
  collect(input: {
    studentId: string;
    invoiceId?: string;
    term: string;
    amount: number;
    mode: FeeReceipt["mode"];
    reference?: string;
  }): FeeReceipt {
    assertClientMutation("feeRepo.collect");
    const amount = money(input.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error(
        `feeRepo.collect: amount must be a positive number, received ${input.amount}`,
      );
    }

    const receipt: FeeReceipt = {
      // Date.now() alone collides when two receipts are raised in the same
      // millisecond (e.g. a double-submit).
      id: `rcp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      studentId: input.studentId,
      invoiceId: input.invoiceId,
      term: input.term,
      amount,
      mode: input.mode,
      reference: input.reference,
      at: new Date().toISOString(),
    };
    state.receipts = [receipt, ...state.receipts];

    if (input.invoiceId) {
      const target = state.invoices.find((i) => i.id === input.invoiceId);
      if (target) {
        // Replace the invoice rather than mutating it in place, so consumers
        // holding the previous object see an unchanged value (and React's
        // concurrent rendering can never observe a half-applied update).
        const paid = money(Math.min(target.amount, target.paid + amount));
        const updated: FeeInvoice = {
          ...target,
          paid,
          status: paid >= target.amount ? "Paid" : paid > 0 ? "Partial" : "Due",
        };
        state.invoices = state.invoices.map((i) =>
          i.id === updated.id ? updated : i,
        );
      }
    }

    // Roll the student's fee status up from their invoices.
    const stu = state.students.find((s) => s.id === input.studentId);
    if (stu) {
      const invs = state.invoices.filter((i) => i.studentId === stu.id);
      const anyDue = invs.some((i) => i.status !== "Paid");
      const anyPaid = invs.some((i) => i.paid > 0);
      const feeStatus: Student["feeStatus"] = !anyDue
        ? "Paid"
        : anyPaid
          ? "Partial"
          : "Due";
      state.students = state.students.map((s) =>
        s.id === stu.id ? { ...s, feeStatus } : s,
      );
    }

    audit({
      action: "Fee Collected",
      entity: "student",
      entityId: input.studentId,
      newValue: `${formatInr(amount)} · ${input.term}`,
    });
    emit();
    return receipt;
  },
};

/** Locale-correct INR formatting (lakh/crore grouping), not `₹` + concatenation. */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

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
  classes: [
    "Nursery",
    "LKG",
    "UKG",
    "I",
    "II",
    "III",
    "IV",
    "V",
    "VI",
    "VII",
    "VIII",
    "IX",
    "X",
    "XI",
    "XII",
  ],
  sections: ["A", "B", "C", "D"],
  subjects: [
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
  ],
  departments: [
    "Mathematics",
    "Science",
    "English",
    "Social Studies",
    "Languages",
    "Computer Science",
    "Physical Education",
    "Arts",
    "Administration",
    "Finance",
    "Transport",
    "Library",
  ],
  designations: [
    "PGT",
    "TGT",
    "PRT",
    "HOD",
    "Vice Principal",
    "Principal",
    "Coordinator",
  ],
  categories: [
    "Teaching",
    "Non-Teaching",
    "Admin",
    "Accounts",
    "Transport",
    "Library",
    "Support",
  ] as const,
  shifts: ["Morning", "General", "Evening"] as const,
  bloodGroups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"],
  entryTypes: [
    "New Admission",
    "Existing Student",
    "Transfer In",
    "Migration Import",
  ] as const,
  inactiveReasons: [
    "Resigned",
    "Terminated",
    "Retired",
    "Long Leave",
    "Duplicate",
    "Other",
  ],
};
