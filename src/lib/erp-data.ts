// Additional mock data for the enterprise ERP surfaces:
// parents, teachers, employees, allocations, PTMs.
// Deterministic — no randomness across renders.

import { students } from "./mock-data";

// -------- Parents --------
export type Parent = {
  id: string;
  name: string;
  relationship: "Father" | "Mother" | "Guardian";
  mobile: string;
  email: string;
  occupation: string;
  qualification: string;
  address: string;
  portalActive: boolean;
  childrenIds: string[];
};

const occupations = ["Engineer", "Doctor", "Business", "Teacher", "Government", "Farmer", "Advocate", "Accountant"];
const quals = ["B.E.", "M.B.B.S.", "M.B.A.", "B.A.", "M.A.", "B.Sc.", "M.Sc.", "PhD"];

export const parents: Parent[] = (() => {
  // Group ~2 students per parent to model multi-child families.
  const list: Parent[] = [];
  for (let i = 0; i < students.length; i += 2) {
    const primary = students[i];
    const sibling = students[i + 1];
    const childrenIds = sibling ? [primary.id, sibling.id] : [primary.id];
    const lastName = primary.name.split(" ").slice(-1)[0];
    const rel = i % 3 === 0 ? "Father" : i % 3 === 1 ? "Mother" : "Guardian";
    list.push({
      id: `par-${String(i / 2 + 1).padStart(4, "0")}`,
      name: `${rel === "Mother" ? "Mrs." : "Mr."} ${primary.guardianName}`,
      relationship: rel,
      mobile: primary.phone,
      email: `parent${i}.${lastName.toLowerCase()}@example.com`,
      occupation: occupations[i % occupations.length],
      qualification: quals[i % quals.length],
      address: primary.address,
      portalActive: i % 5 !== 0,
      childrenIds,
    });
  }
  return list;
})();

export function parentsForStudent(studentId: string): Parent[] {
  return parents.filter((p) => p.childrenIds.includes(studentId));
}

// -------- Teachers --------

/** Shared across staff records. "Other" is accepted on intake forms. */
export type Gender = "Male" | "Female" | "Other";

export type TeacherStatus = "Active" | "On Leave" | "Inactive";

export type TeacherQualification = {
  id: string;
  degree: string;
  institution: string;
  yearOfPassing: string;
  percentage: string;
};

export type TeacherExperience = {
  id: string;
  organization: string;
  designation: string;
  /** ISO yyyy-mm-dd */
  fromDate: string;
  /** ISO yyyy-mm-dd */
  toDate: string;
};

export type TeacherAcademicAllocation = {
  id: string;
  academicYear: string;
  board: string;
  /** Comma-separated class list as entered on the form, e.g. "VI, VII". */
  classes: string;
  sections: string;
  subjects: string;
  classTeacherAssignment: string;
};

/**
 * Portal login linked to a teacher. `password` is only ever present on the
 * in-flight create/update payload — it is never persisted onto the stored
 * record (see teacherRepo in erp-store.ts).
 */
export type TeacherLoginAccount = {
  userId: string;
  username: string;
  email: string;
  password?: string;
};

export type Teacher = {
  id: string;
  employeeId: string;
  name: string;
  gender: Gender;
  department: string;
  designation: string;
  subjects: string[];
  classes: string[];
  isClassTeacher: boolean;
  classTeacherOf?: string;
  /** Highest/primary qualification — derived from `qualifications[0]` on save. */
  qualification: string;
  /** Total years of experience — derived from `experiences[]` on save. */
  experienceYears: number;
  workloadPerWeek: number;
  attendancePct: number;
  mobile: string;
  email: string;
  status: TeacherStatus;
  joinDate: string;

  // --- Extended HR profile (optional: the 24 seeded records omit these) ---
  teacherCode?: string;
  /** base64 data URL so the photo survives a refresh without object URLs. */
  photoUrl?: string;
  dob?: string;
  bloodGroup?: string;
  school?: string;
  branch?: string;
  teacherType?: string;
  employmentType?: string;
  /** Date of joining as captured on the HR form (mirrors `joinDate`). */
  joiningDate?: string;
  reportingManager?: string;
  loginAccount?: TeacherLoginAccount | null;
  qualifications?: TeacherQualification[];
  experiences?: TeacherExperience[];
  academicAllocations?: TeacherAcademicAllocation[];
};

const departments = ["Mathematics", "Science", "English", "Social Studies", "Languages", "Computer Science", "Physical Education", "Arts"];
const designations = ["PGT", "TGT", "PRT", "HOD", "Vice Principal"];
const subjectsByDept: Record<string, string[]> = {
  Mathematics: ["Mathematics", "Algebra", "Geometry"],
  Science: ["Physics", "Chemistry", "Biology", "General Science"],
  English: ["English Language", "English Literature"],
  "Social Studies": ["History", "Civics", "Geography", "Economics"],
  Languages: ["Hindi", "Tamil", "Sanskrit", "French"],
  "Computer Science": ["Computer Science", "IT", "AI Basics"],
  "Physical Education": ["Physical Education", "Yoga"],
  Arts: ["Music", "Painting", "Dance", "Drama"],
};

const teacherFirst = ["Rajesh", "Priya", "Anand", "Meera", "Sundar", "Lakshmi", "Ramesh", "Kavita", "Suresh", "Divya", "Naveen", "Anita", "Karthik", "Nithya", "Ravi", "Sowmya", "Vijay", "Radha"];
const teacherLast = ["Iyer", "Menon", "Nair", "Rao", "Kumar", "Sharma", "Verma", "Reddy", "Krishnan", "Balan"];

export const teachers: Teacher[] = Array.from({ length: 24 }, (_, i) => {
  const dept = departments[i % departments.length];
  const subs = subjectsByDept[dept];
  const first = teacherFirst[i % teacherFirst.length];
  const last = teacherLast[i % teacherLast.length];
  const gender = i % 2 === 0 ? "Male" : "Female";
  const isCT = i % 3 === 0;
  const classes = [`${["VI", "VII", "VIII", "IX", "X", "XI", "XII"][i % 7]}-${["A", "B", "C"][i % 3]}`];
  return {
    id: `tch-${String(i + 1).padStart(4, "0")}`,
    employeeId: `EMP${String(i + 101).padStart(4, "0")}`,
    name: `${gender === "Female" ? "Ms." : "Mr."} ${first} ${last}`,
    gender,
    department: dept,
    designation: designations[i % designations.length],
    subjects: subs.slice(0, ((i % 2) + 1)),
    classes,
    isClassTeacher: isCT,
    classTeacherOf: isCT ? classes[0] : undefined,
    qualification: quals[i % quals.length],
    experienceYears: 2 + (i % 18),
    workloadPerWeek: 20 + (i % 12),
    attendancePct: 88 + (i % 12),
    mobile: `9${String(700000000 + i * 12345).slice(0, 9)}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@school.edu`,
    status: i % 11 === 0 ? "On Leave" : "Active",
    joinDate: `${2015 + (i % 10)}-06-01`,
  };
});

// -------- Employees --------
export type Employee = {
  id: string;
  employeeId: string;
  /** Portal login id, when one was created. Used for uniqueness checks. */
  userId?: string;
  name: string;
  category: "Teaching" | "Non-Teaching" | "Admin" | "Accounts" | "Transport" | "Library" | "Support";
  department: string;
  designation: string;
  branch: string;
  shift: "Morning" | "General" | "Evening";
  status: "Active" | "On Leave" | "Inactive";
  attendancePct: number;
  joinDate: string;
  mobile: string;
};

const empFirst = ["Ganesh", "Muthu", "Selvi", "Prakash", "Latha", "Kannan", "Devi", "Raj", "Amutha", "Sekar", "Sathya"];
const empLast = ["S.", "R.", "K.", "M.", "V.", "P."];
const empCats: Employee["category"][] = ["Admin", "Accounts", "Transport", "Library", "Support", "Non-Teaching"];

export const employees: Employee[] = [
  ...teachers.map<Employee>((t) => ({
    id: `emp-tch-${t.id}`,
    employeeId: t.employeeId,
    name: t.name,
    category: "Teaching",
    department: t.department,
    designation: t.designation,
    branch: "Main Campus",
    shift: "General",
    status: t.status,
    attendancePct: t.attendancePct,
    joinDate: t.joinDate,
    mobile: t.mobile,
  })),
  ...Array.from({ length: 20 }, (_, i) => {
    const cat = empCats[i % empCats.length];
    const dept =
      cat === "Accounts" ? "Finance" :
      cat === "Transport" ? "Transport" :
      cat === "Library" ? "Library" :
      cat === "Support" ? "Housekeeping" :
      cat === "Admin" ? "Administration" : "Operations";
    return {
      id: `emp-${String(i + 1).padStart(4, "0")}`,
      employeeId: `EMP${String(i + 501).padStart(4, "0")}`,
      name: `${empFirst[i % empFirst.length]} ${empLast[i % empLast.length]}`,
      category: cat,
      department: dept,
      designation: cat === "Transport" ? "Driver" : cat === "Library" ? "Librarian" : cat === "Accounts" ? "Accountant" : "Executive",
      branch: "Main Campus",
      shift: (["Morning", "General", "Evening"] as const)[i % 3],
      status: (i % 13 === 0 ? "On Leave" : "Active") as Employee["status"],
      attendancePct: 85 + (i % 15),
      joinDate: `${2016 + (i % 9)}-04-10`,
      mobile: `9${String(600000000 + i * 54321).slice(0, 9)}`,
    };
  }),
];

// -------- PTM --------
export type PTMEvent = {
  id: string;
  title: string;
  classSection: string;
  date: string;
  mode: "Online" | "Offline";
  invited: number;
  confirmed: number;
  completed: number;
  status: "Upcoming" | "Ongoing" | "Completed" | "Cancelled";
};

export const ptmEvents: PTMEvent[] = [
  { id: "ptm-001", title: "Mid-Term Review — VIII-A", classSection: "VIII-A", date: "2026-07-18", mode: "Offline", invited: 42, confirmed: 30, completed: 0, status: "Upcoming" },
  { id: "ptm-002", title: "Academic Progress — IX-B", classSection: "IX-B", date: "2026-07-19", mode: "Offline", invited: 45, confirmed: 38, completed: 0, status: "Upcoming" },
  { id: "ptm-003", title: "Behaviour Review — X-A", classSection: "X-A", date: "2026-07-12", mode: "Online", invited: 40, confirmed: 36, completed: 36, status: "Completed" },
  { id: "ptm-004", title: "Fee Discussion — VII-C", classSection: "VII-C", date: "2026-06-28", mode: "Offline", invited: 22, confirmed: 18, completed: 15, status: "Completed" },
  { id: "ptm-005", title: "Term-End PTM — XI-A", classSection: "XI-A", date: "2026-07-25", mode: "Offline", invited: 60, confirmed: 20, completed: 0, status: "Upcoming" },
];

// -------- Aggregate stats --------
export function erpOverview() {
  return {
    schools: 3,
    branches: 5,
    academicYears: 4,
    students: students.length,
    parents: parents.length,
    teachers: teachers.length,
    employees: employees.length,
    classes: 14,
    sections: 3 * 14,
    upcomingPtm: ptmEvents.filter((e) => e.status === "Upcoming").length,
    staffOnLeave: employees.filter((e) => e.status === "On Leave").length,
    leads: 87,
    pendingApprovals: 12,
  };
}
