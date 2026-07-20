import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as students, r as feeInvoices } from "./mock-data-eQ14ph9b.mjs";
import { o as teachers, r as parents, t as employees } from "./erp-data-P2hiR_mN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/erp-store-BnHeydjc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var state = {
	students: [...students],
	parents: [...parents],
	teachers: [...teachers],
	employees: [...employees],
	allocations: teachers.slice(0, 8).flatMap((t, i) => t.classes.map((c, ci) => {
		const [cls, sec] = c.split("-");
		return {
			id: `alloc-${t.id}-${ci}`,
			teacherId: t.id,
			className: cls,
			section: sec,
			subject: t.subjects[0] ?? "General",
			periodsPerWeek: 5 + i % 3,
			priority: [
				"High",
				"Normal",
				"Low"
			][i % 3]
		};
	})),
	invoices: [...feeInvoices],
	receipts: [],
	statusHistory: [],
	audit: []
};
var listeners = /* @__PURE__ */ new Set();
var emit = () => listeners.forEach((l) => l());
var subscribe = (l) => {
	listeners.add(l);
	return () => listeners.delete(l);
};
function useSlice(selector) {
	return (0, import_react.useSyncExternalStore)(subscribe, () => selector(state), () => selector(state));
}
function nextId(prefix, existing) {
	const n = existing.length + 1;
	return `${prefix}-${String(n).padStart(4, "0")}`;
}
function audit(entry) {
	state.audit.unshift({
		id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
		user: "current-user",
		at: (/* @__PURE__ */ new Date()).toISOString(),
		...entry
	});
}
var studentRepo = {
	useAll: () => useSlice((s) => s.students),
	find: (id) => state.students.find((s) => s.id === id),
	isRollNoUnique(input) {
		return !state.students.some((s) => s.className === input.className && s.section === input.section && s.rollNo === input.rollNo && s.id !== input.excludeId);
	},
	create(input) {
		const id = nextId("stu", state.students);
		const admissionNo = input.admissionNo?.trim() || `ADM${(/* @__PURE__ */ new Date()).getFullYear()}${String(state.students.length + 1).padStart(4, "0")}`;
		const name = [
			input.firstName,
			input.middleName,
			input.lastName
		].filter(Boolean).join(" ");
		const student = {
			id,
			admissionNo,
			rollNo: input.currentRollNo,
			name,
			gender: input.gender,
			className: input.className,
			section: input.section,
			dob: input.dob,
			guardianName: input.primaryContact === "Mother" ? input.motherName || "" : input.primaryContact === "Guardian" ? input.guardianName || "" : input.fatherName || input.guardianName || "",
			phone: input.mobile,
			email: input.email,
			address: input.address,
			bloodGroup: input.bloodGroup,
			admissionDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			status: "Active",
			transport: input.transport,
			feeStatus: "Due"
		};
		state.students = [student, ...state.students];
		const primary = input.primaryContact === "Mother" ? input.motherName : input.primaryContact === "Guardian" ? input.guardianName : input.fatherName;
		if (primary) state.parents = [{
			id: nextId("par", state.parents),
			name: primary,
			relationship: input.primaryContact === "Mother" ? "Mother" : input.primaryContact === "Guardian" ? "Guardian" : "Father",
			mobile: input.primaryContact === "Mother" ? input.motherMobile || "" : input.primaryContact === "Guardian" ? input.guardianMobile || "" : input.fatherMobile || "",
			email: input.primaryContact === "Mother" ? input.motherEmail || "" : input.primaryContact === "Guardian" ? "" : input.fatherEmail || "",
			occupation: input.primaryContact === "Mother" ? input.motherOccupation || "" : input.primaryContact === "Guardian" ? "" : input.fatherOccupation || "",
			qualification: "",
			address: input.address,
			portalActive: false,
			childrenIds: [id]
		}, ...state.parents];
		state.invoices = [{
			id: `inv-${id}-adm`,
			studentId: id,
			term: "Admission Fee",
			amount: 25e3,
			paid: 0,
			dueDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			status: "Due"
		}, ...state.invoices];
		audit({
			action: "Student Created",
			entity: "student",
			entityId: id,
			newValue: name
		});
		emit();
		return student;
	},
	setStatus(id, status, meta) {
		const s = state.students.find((x) => x.id === id);
		if (!s) return;
		const from = s.status;
		s.status = status;
		state.students = [...state.students];
		state.statusHistory = [{
			entityType: "student",
			entityId: id,
			from,
			to: status,
			reason: meta?.reason,
			remarks: meta?.remarks,
			effectiveDate: meta?.effectiveDate || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			at: (/* @__PURE__ */ new Date()).toISOString()
		}, ...state.statusHistory];
		audit({
			action: `Student ${status === "Active" ? "Activated" : "Inactivated"}`,
			entity: "student",
			entityId: id,
			oldValue: from,
			newValue: status
		});
		emit();
	}
};
var teacherRepo = {
	useAll: () => useSlice((s) => s.teachers),
	find: (id) => state.teachers.find((t) => t.id === id),
	create(input) {
		const id = nextId("tch", state.teachers);
		const employeeId = input.employeeId?.trim() || `EMP${String(state.teachers.length + 200).padStart(4, "0")}`;
		const t = {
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
			joinDate: input.joiningDate
		};
		state.teachers = [t, ...state.teachers];
		state.allocations = [...input.allocations.map((a, i) => ({
			...a,
			id: `alloc-${id}-${i}`,
			teacherId: id
		})), ...state.allocations];
		state.employees = [{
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
			mobile: input.mobile
		}, ...state.employees];
		audit({
			action: "Teacher Created",
			entity: "teacher",
			entityId: id,
			newValue: input.name
		});
		emit();
		return t;
	},
	setStatus(id, status, meta) {
		const t = state.teachers.find((x) => x.id === id);
		if (!t) return;
		const from = t.status;
		t.status = status === "Active" ? "Active" : status === "On Leave" ? "On Leave" : "Inactive";
		state.teachers = [...state.teachers];
		state.statusHistory = [{
			entityType: "teacher",
			entityId: id,
			from,
			to: status,
			reason: meta?.reason,
			remarks: meta?.remarks,
			effectiveDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			at: (/* @__PURE__ */ new Date()).toISOString()
		}, ...state.statusHistory];
		audit({
			action: `Teacher ${status}`,
			entity: "teacher",
			entityId: id,
			oldValue: from,
			newValue: status
		});
		emit();
	}
};
var allocationRepo = {
	useAll: () => useSlice((s) => s.allocations),
	useByTeacher: (teacherId) => useSlice((s) => s.allocations.filter((a) => a.teacherId === teacherId)),
	useByClass: (className, section) => useSlice((s) => s.allocations.filter((a) => a.className === className && a.section === section))
};
var employeeRepo = {
	useAll: () => useSlice((s) => s.employees),
	find: (id) => state.employees.find((e) => e.id === id),
	create(input) {
		const id = nextId("emp", state.employees);
		const employeeId = input.employeeId?.trim() || `EMP${String(state.employees.length + 700).padStart(4, "0")}`;
		const name = [
			input.salutation,
			input.firstName,
			input.middleName,
			input.lastName
		].filter(Boolean).join(" ");
		const e = {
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
			mobile: input.personalMobile
		};
		state.employees = [e, ...state.employees];
		audit({
			action: "Employee Created",
			entity: "employee",
			entityId: id,
			newValue: name
		});
		emit();
		return e;
	},
	setStatus(id, status, meta) {
		const e = state.employees.find((x) => x.id === id);
		if (!e) return;
		const from = e.status;
		e.status = status === "Active" ? "Active" : status === "On Leave" ? "On Leave" : "Inactive";
		state.employees = [...state.employees];
		state.statusHistory = [{
			entityType: "employee",
			entityId: id,
			from,
			to: status,
			reason: meta?.reason,
			remarks: meta?.remarks,
			effectiveDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			at: (/* @__PURE__ */ new Date()).toISOString()
		}, ...state.statusHistory];
		audit({
			action: `Employee ${status}`,
			entity: "employee",
			entityId: id,
			oldValue: from,
			newValue: status
		});
		emit();
	}
};
var feeRepo = {
	useByStudent: (studentId) => useSlice((s) => s.invoices.filter((i) => i.studentId === studentId)),
	useReceiptsByStudent: (studentId) => useSlice((s) => s.receipts.filter((r) => r.studentId === studentId)),
	collect(input) {
		const receipt = {
			id: `rcp-${Date.now()}`,
			studentId: input.studentId,
			invoiceId: input.invoiceId,
			term: input.term,
			amount: input.amount,
			mode: input.mode,
			reference: input.reference,
			at: (/* @__PURE__ */ new Date()).toISOString()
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
		const stu = state.students.find((s) => s.id === input.studentId);
		if (stu) {
			const invs = state.invoices.filter((i) => i.studentId === stu.id);
			const anyDue = invs.some((i) => i.status !== "Paid");
			const anyPaid = invs.some((i) => i.paid > 0);
			stu.feeStatus = !anyDue ? "Paid" : anyPaid ? "Partial" : "Due";
			state.students = [...state.students];
		}
		audit({
			action: "Fee Collected",
			entity: "student",
			entityId: input.studentId,
			newValue: `₹${input.amount} · ${input.term}`
		});
		emit();
		return receipt;
	}
};
var masterOptions = {
	academicYears: [
		"2024-25",
		"2025-26",
		"2026-27"
	],
	schools: [
		"AVT NOVA Main",
		"AVT NOVA Junior",
		"AVT NOVA Senior"
	],
	branches: [
		"Main Campus",
		"North Campus",
		"South Campus"
	],
	boards: [
		"CBSE",
		"ICSE",
		"State Board",
		"IB",
		"Cambridge"
	],
	mediums: [
		"English",
		"Tamil",
		"Hindi"
	],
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
		"XII"
	],
	sections: [
		"A",
		"B",
		"C",
		"D"
	],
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
		"Painting"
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
		"Library"
	],
	designations: [
		"PGT",
		"TGT",
		"PRT",
		"HOD",
		"Vice Principal",
		"Principal",
		"Coordinator"
	],
	categories: [
		"Teaching",
		"Non-Teaching",
		"Admin",
		"Accounts",
		"Transport",
		"Library",
		"Support"
	],
	shifts: [
		"Morning",
		"General",
		"Evening"
	],
	bloodGroups: [
		"A+",
		"A-",
		"B+",
		"B-",
		"O+",
		"O-",
		"AB+",
		"AB-"
	],
	entryTypes: [
		"New Admission",
		"Existing Student",
		"Transfer In",
		"Migration Import"
	],
	inactiveReasons: [
		"Resigned",
		"Terminated",
		"Retired",
		"Long Leave",
		"Duplicate",
		"Other"
	]
};
//#endregion
export { studentRepo as a, masterOptions as i, employeeRepo as n, teacherRepo as o, feeRepo as r, allocationRepo as t };
