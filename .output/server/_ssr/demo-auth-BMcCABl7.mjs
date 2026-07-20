//#region node_modules/.nitro/vite/services/ssr/assets/demo-auth-BMcCABl7.js
var demoAccounts = [
	{
		role: "super-admin",
		label: "Super Admin",
		description: "Full platform, schools, users, security & audit.",
		userId: "superadmin",
		email: "superadmin@school.demo",
		password: "Demo@123",
		landing: "/dashboard/super-admin"
	},
	{
		role: "principal",
		label: "Principal",
		description: "School overview, staff, academics & approvals.",
		userId: "principal",
		email: "principal@school.demo",
		password: "Demo@123",
		landing: "/dashboard/principal"
	},
	{
		role: "teacher",
		label: "Teacher",
		description: "Classes, attendance, homework & marks entry.",
		userId: "teacher",
		email: "teacher@school.demo",
		password: "Demo@123",
		landing: "/dashboard/teacher"
	},
	{
		role: "student",
		label: "Student",
		description: "Timetable, homework, results & fees.",
		userId: "student",
		email: "student@school.demo",
		password: "Demo@123",
		landing: "/dashboard/student"
	},
	{
		role: "parent",
		label: "Parent",
		description: "Child progress, attendance, fees & transport.",
		userId: "parent",
		email: "parent@school.demo",
		password: "Demo@123",
		landing: "/dashboard/parent"
	},
	{
		role: "accountant",
		label: "Accountant",
		description: "Collections, cash book, receivables & reports.",
		userId: "accountant",
		email: "accountant@school.demo",
		password: "Demo@123",
		landing: "/dashboard/accountant"
	},
	{
		role: "admission",
		label: "Admission / CRM",
		description: "Leads, enquiries, funnel & counselor tasks.",
		userId: "admission",
		email: "admission@school.demo",
		password: "Demo@123",
		landing: "/dashboard/admission"
	}
];
var STORAGE_KEY = "vidyalaya.demoSession";
function isDemoEnabled() {
	return true;
}
function findDemoAccount(identifier, password) {
	const id = identifier.trim().toLowerCase();
	return demoAccounts.find((a) => (a.userId === id || a.email.toLowerCase() === id) && a.password === password) ?? null;
}
function setDemoSession(account) {
	if (typeof window === "undefined") return;
	const session = {
		role: account.role,
		name: account.label,
		email: account.email,
		loggedInAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}
function getDemoSession() {
	if (typeof window === "undefined") return null;
	const raw = window.localStorage.getItem(STORAGE_KEY);
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function clearDemoSession() {
	if (typeof window === "undefined") return;
	window.localStorage.removeItem(STORAGE_KEY);
}
//#endregion
export { isDemoEnabled as a, getDemoSession as i, demoAccounts as n, setDemoSession as o, findDemoAccount as r, clearDemoSession as t };
