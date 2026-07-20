import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as ModuleHub } from "./_ssr/module-hub-BmDuzpIJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.reports-D0dIn-zW.js
var import_jsx_runtime = require_jsx_runtime();
function ReportCenter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleHub, {
		title: "Report Center",
		description: "Every operational, academic, financial, HR and compliance report — filterable, exportable, schedulable.",
		kpis: [
			{
				label: "Standard Reports",
				value: 120
			},
			{
				label: "Saved Views",
				value: 14
			},
			{
				label: "Scheduled",
				value: 6
			},
			{
				label: "Custom Builders",
				value: 3
			}
		],
		sections: [
			{
				title: "Student & Parent",
				tiles: [
					{
						label: "Student Master",
						to: "/students"
					},
					{
						label: "Student Directory",
						to: "/students"
					},
					{ label: "Class-wise / Section-wise" },
					{ label: "New Admissions" },
					{ label: "Transfers & TC" },
					{
						label: "Parent Directory",
						to: "/parents"
					},
					{ label: "Parent-Student Mapping" },
					{ label: "PTM Participation" }
				]
			},
			{
				title: "Teacher & Employee",
				tiles: [
					{
						label: "Teacher Master",
						to: "/teachers"
					},
					{ label: "Subject Allocation" },
					{ label: "Workload" },
					{
						label: "Employee Master",
						to: "/employees"
					},
					{ label: "Attendance & Leave" },
					{ label: "Payroll Summary" }
				]
			},
			{
				title: "Attendance & Academics",
				tiles: [
					{
						label: "Daily Attendance",
						to: "/attendance"
					},
					{ label: "Monthly / Trend" },
					{ label: "Absentee & Consecutive" },
					{ label: "Syllabus Progress" },
					{ label: "Homework Completion" },
					{ label: "Exam Marks & Grades" },
					{ label: "Rank & Progress Card" }
				]
			},
			{
				title: "Finance",
				tiles: [
					{
						label: "Fee Collection",
						to: "/fees"
					},
					{ label: "Outstanding & Defaulters" },
					{ label: "Concessions & Scholarships" },
					{ label: "Daily Cash Book" },
					{ label: "Bank Reconciliation" },
					{ label: "Income & Expenditure" }
				]
			},
			{
				title: "Operations",
				tiles: [
					{ label: "Library Circulation" },
					{ label: "Inventory Movement" },
					{ label: "Transport Utilisation" },
					{ label: "Hostel Occupancy" },
					{ label: "Medical Incidents" },
					{ label: "Complaints & SLA" }
				]
			},
			{
				title: "Governance",
				tiles: [
					{ label: "Audit Trail" },
					{ label: "Approval History" },
					{ label: "Security Events" },
					{
						label: "Custom Report Builder",
						badge: "beta"
					},
					{ label: "Scheduled Reports" }
				]
			}
		]
	});
}
//#endregion
export { ReportCenter as component };
