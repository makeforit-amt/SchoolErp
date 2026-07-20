import { m as createFileRoute, p as lazyRouteComponent } from "./_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.module._slug-DpOo2YfL.js
var MODULE_META = {
	academics: {
		title: "Academics",
		description: "Curriculum, syllabus, lesson plans, homework, projects, class notes and academic calendar.",
		features: [
			"Curriculum planner",
			"Syllabus progress",
			"Lesson plans",
			"Homework",
			"Daily diary",
			"Study materials"
		]
	},
	exams: {
		title: "Exams & Results",
		description: "Exam scheduling, marks entry, grading, result publication and analytics.",
		features: [
			"Exam schedule",
			"Hall tickets",
			"Marks entry",
			"Grade system",
			"Result publication",
			"Rank list"
		]
	},
	lms: {
		title: "Learning Management",
		description: "Courses, live classes, recorded lessons, quizzes and learning progress.",
		features: [
			"Courses",
			"Live classes",
			"Recorded lessons",
			"Assignments",
			"Question bank",
			"Online exams"
		]
	},
	crm: {
		title: "Admission CRM",
		description: "Leads, enquiries, campus visits, applications, verification and selection funnel.",
		features: [
			"Lead capture",
			"Enquiries",
			"Follow-ups",
			"Applications",
			"Document verification",
			"Selection funnel"
		]
	},
	accounts: {
		title: "Accounts & Finance",
		description: "Vouchers, ledgers, cash & bank books, budgets and financial statements.",
		features: [
			"Chart of accounts",
			"Vouchers",
			"Cash & bank book",
			"Trial balance",
			"Budget",
			"Reconciliation"
		]
	},
	payroll: {
		title: "Payroll",
		description: "Salary structures, payroll runs, payslips, statutory deductions and bank advice.",
		features: [
			"Salary structure",
			"Payroll run",
			"Payslip",
			"Reimbursements",
			"Bank advice",
			"Statutory reports"
		]
	},
	hrms: {
		title: "HRMS",
		description: "Recruitment, onboarding, performance, appraisals, training and exit.",
		features: [
			"Recruitment",
			"Onboarding",
			"Performance",
			"Appraisals",
			"Training",
			"Exit & clearance"
		]
	},
	approvals: {
		title: "Approvals",
		description: "Workflow-driven approvals for concessions, refunds, purchases, leaves and corrections.",
		features: [
			"Pending approvals",
			"Fee concession",
			"Refunds",
			"Purchase",
			"Leave",
			"Marks & attendance correction"
		]
	},
	audit: {
		title: "Audit & Security",
		description: "Login history, sensitive access logs, user activity, permissions and device sessions.",
		features: [
			"Login history",
			"Failed logins",
			"Add/edit/delete logs",
			"Permission changes",
			"Export logs",
			"Device sessions"
		]
	},
	library: {
		title: "Library",
		description: "Book master, accession, issue/return, reservations, fines and stock verification.",
		features: [
			"Book master",
			"Accession",
			"Issue & return",
			"Reservations",
			"Fines",
			"Stock verification"
		]
	},
	transport: {
		title: "Transport",
		description: "Vehicles, drivers, routes, stops, allocation, GPS tracking and maintenance.",
		features: [
			"Vehicles",
			"Drivers",
			"Routes & stops",
			"Allocation",
			"GPS tracking",
			"Maintenance & fitness"
		]
	},
	hostel: {
		title: "Hostel",
		description: "Blocks, floors, rooms, beds, allocation, mess and visitor management.",
		features: [
			"Blocks & rooms",
			"Bed allocation",
			"Attendance",
			"Mess & meal plan",
			"Visitors",
			"Complaints"
		]
	},
	inventory: {
		title: "Inventory & Assets",
		description: "Item master, stores, stock movement, purchase, vendors and asset lifecycle.",
		features: [
			"Item master",
			"Stock in/out",
			"Purchase order",
			"Vendors",
			"Asset allocation",
			"Barcode"
		]
	},
	medical: {
		title: "Medical & Health",
		description: "Health profiles, allergies, vaccinations, medical incidents and alerts.",
		features: [
			"Health profiles",
			"Allergies",
			"Vaccinations",
			"Incidents",
			"Doctor / nurse visits",
			"Alerts"
		]
	},
	communication: {
		title: "Communication",
		description: "Announcements, SMS, email, WhatsApp, push and in-app notifications.",
		features: [
			"Announcements",
			"SMS",
			"Email",
			"WhatsApp",
			"Push",
			"Templates & logs"
		]
	},
	complaints: {
		title: "Complaints & Grievance",
		description: "Categorised complaints with SLA, escalation and resolution workflow.",
		features: [
			"Student / Parent / Staff",
			"Anonymous complaint",
			"SLA",
			"Escalation",
			"Resolution",
			"Feedback"
		]
	},
	visitors: {
		title: "Visitors",
		description: "Visitor registration, QR passes, host approval and history.",
		features: [
			"Registration",
			"QR pass",
			"Host approval",
			"Check-in / out",
			"History",
			"Reports"
		]
	},
	documents: {
		title: "Documents",
		description: "Central document vault with expiry tracking and access permissions.",
		features: [
			"Student docs",
			"Parent docs",
			"Employee docs",
			"Version control",
			"Expiry tracking",
			"Permissions"
		]
	},
	certificates: {
		title: "Certificates",
		description: "Bonafide, study, conduct, transfer and custom certificate templates.",
		features: [
			"Bonafide",
			"Study",
			"Conduct",
			"Transfer",
			"Custom templates",
			"Register"
		]
	},
	settings: {
		title: "Settings",
		description: "Organization, branding, users, roles, permissions, integrations and security.",
		features: [
			"Organization",
			"Branding",
			"Users & roles",
			"Permissions",
			"Integrations",
			"Backup"
		]
	}
};
var $$splitComponentImporter = () => import("./_app.module._slug-B-WATC5L.mjs");
var Route = createFileRoute("/_app/module/$slug")({
	head: ({ params }) => ({ meta: [{ title: `${MODULE_META[params.slug]?.title ?? "Module"} — AVT NOVA` }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as n, MODULE_META as t };
