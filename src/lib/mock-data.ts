// Mock data for the school ERP foundation. Replace with backend calls later.

export type Student = {
  id: string;
  admissionNo: string;
  rollNo: string;
  name: string;
  gender: "Male" | "Female";
  className: string;
  section: string;
  dob: string;
  guardianName: string;
  phone: string;
  email: string;
  address: string;
  bloodGroup: string;
  admissionDate: string;
  status: "Active" | "Inactive" | "TC Issued";
  transport: boolean;
  feeStatus: "Paid" | "Partial" | "Due";
};

const firstNames = [
  "Aarav","Vivaan","Aditya","Ishaan","Krishna","Reyansh","Ayaan","Arjun","Vihaan","Kabir",
  "Ananya","Diya","Aadhya","Saanvi","Myra","Aarohi","Anika","Navya","Kiara","Ira",
];
const lastNames = ["Sharma","Verma","Iyer","Nair","Reddy","Menon","Patel","Rao","Kumar","Singh"];
const sections = ["A","B","C"];
const classes = ["Nursery","LKG","UKG","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];

function seeded(i: number) {
  const rnd = (n: number) => Math.abs(Math.sin(i * 9301 + n * 49297) * 233280) % 1;
  return rnd;
}

export const students: Student[] = Array.from({ length: 60 }, (_, i) => {
  const r = seeded(i + 1);
  const gender = r(1) > 0.5 ? "Male" : "Female";
  const first = firstNames[Math.floor(r(2) * firstNames.length)];
  const last = lastNames[Math.floor(r(3) * lastNames.length)];
  const cls = classes[Math.floor(r(4) * classes.length)];
  const sec = sections[Math.floor(r(5) * sections.length)];
  const feeR = r(6);
  const feeStatus = feeR > 0.7 ? "Due" : feeR > 0.4 ? "Partial" : "Paid";
  const year = 2010 + Math.floor(r(7) * 12);
  return {
    id: `stu-${String(i + 1).padStart(4, "0")}`,
    admissionNo: `ADM${2024}${String(i + 1).padStart(4, "0")}`,
    rollNo: String(i + 1).padStart(2, "0"),
    name: `${first} ${last}`,
    gender,
    className: cls,
    section: sec,
    dob: `${year}-0${1 + Math.floor(r(8) * 8)}-1${Math.floor(r(9) * 9)}`,
    guardianName: `${lastNames[Math.floor(r(10) * lastNames.length)]} ${last}`,
    phone: `9${Math.floor(100000000 + r(11) * 899999999)}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@example.com`,
    address: `${Math.floor(r(12) * 200) + 1}, MG Road, Chennai`,
    bloodGroup: ["A+","B+","O+","AB+","A-","O-"][Math.floor(r(13) * 6)],
    admissionDate: `${2020 + Math.floor(r(14) * 5)}-06-15`,
    status: r(15) > 0.95 ? "Inactive" : "Active",
    transport: r(16) > 0.5,
    feeStatus,
  };
});

export type AttendanceRow = {
  studentId: string;
  status: "Present" | "Absent" | "Late" | "Leave";
};

export function getTodayAttendance(className: string, section: string): AttendanceRow[] {
  const list = students.filter((s) => s.className === className && s.section === section);
  return list.map((s, i) => {
    const r = Math.abs(Math.sin(i * 13 + s.rollNo.charCodeAt(0))) % 1;
    const status: AttendanceRow["status"] =
      r > 0.92 ? "Leave" : r > 0.85 ? "Late" : r > 0.75 ? "Absent" : "Present";
    return { studentId: s.id, status };
  });
}

export type FeeInvoice = {
  id: string;
  studentId: string;
  term: string;
  amount: number;
  paid: number;
  dueDate: string;
  status: "Paid" | "Partial" | "Due" | "Overdue";
};

export const feeInvoices: FeeInvoice[] = students.flatMap((s, i) => {
  const terms = ["Term 1", "Term 2", "Term 3"];
  return terms.map((t, ti) => {
    const amount = 12000 + ((i * 100 + ti * 300) % 4000);
    const r = Math.abs(Math.sin(i * 7 + ti * 3)) % 1;
    const paid = r > 0.7 ? 0 : r > 0.4 ? Math.round(amount / 2) : amount;
    const status: FeeInvoice["status"] =
      paid === 0 ? (ti === 0 ? "Overdue" : "Due") : paid < amount ? "Partial" : "Paid";
    return {
      id: `inv-${s.id}-${ti + 1}`,
      studentId: s.id,
      term: t,
      amount,
      paid,
      dueDate: `2025-0${ti + 4}-10`,
      status,
    };
  });
});

export const dashboardStats = () => {
  const total = students.length;
  const active = students.filter((s) => s.status === "Active").length;
  const dues = feeInvoices.filter((f) => f.status !== "Paid");
  const outstanding = dues.reduce((sum, f) => sum + (f.amount - f.paid), 0);
  const collected = feeInvoices.reduce((s, f) => s + f.paid, 0);
  return { total, active, outstanding, collected, invoices: feeInvoices.length };
};

export const classSections = Array.from(
  new Set(students.map((s) => `${s.className}-${s.section}`)),
).sort();
