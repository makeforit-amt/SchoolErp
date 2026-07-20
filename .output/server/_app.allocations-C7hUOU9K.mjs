import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { n as erpOverview } from "./_ssr/erp-data-P2hiR_mN.mjs";
import { t as ModuleHub } from "./_ssr/module-hub-BmDuzpIJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.allocations-C7hUOU9K.js
var import_jsx_runtime = require_jsx_runtime();
function AllocationsHub() {
	const o = erpOverview();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleHub, {
		title: "Allocation Center",
		description: "Wire students, parents, teachers, classes, subjects, rooms and shifts together. Every allocation is auditable, effective-dated and conflict-checked.",
		kpis: [
			{
				label: "Students",
				value: o.students
			},
			{
				label: "Teachers",
				value: o.teachers
			},
			{
				label: "Sections",
				value: o.sections
			},
			{
				label: "Rooms",
				value: 42
			}
		],
		sections: [
			{
				title: "Student allocations",
				tiles: [
					{
						label: "Student → Parent / Guardian",
						to: "/parents",
						description: "Map students to one or more guardians."
					},
					{
						label: "Student → Class & Section",
						to: "/students",
						description: "Assign class, section and roll number."
					},
					{ label: "Student → House" },
					{ label: "Student → Transport Route" },
					{ label: "Student → Hostel / Room / Bed" }
				]
			},
			{
				title: "Teacher allocations",
				tiles: [
					{
						label: "Teacher → Subject",
						to: "/teachers"
					},
					{
						label: "Teacher → Class / Section",
						to: "/teachers"
					},
					{
						label: "Class Teacher assignment",
						to: "/teachers"
					},
					{ label: "Teacher → Room / Lab" },
					{ label: "Substitute teacher pool" }
				]
			},
			{
				title: "Employee allocations",
				tiles: [
					{
						label: "Employee → Department",
						to: "/employees"
					},
					{
						label: "Employee → Designation",
						to: "/employees"
					},
					{
						label: "Employee → Branch",
						to: "/employees"
					},
					{
						label: "Employee → Shift",
						to: "/employees"
					}
				]
			},
			{
				title: "Attendance allocation",
				tiles: [
					{ label: "Attendance method (Manual / QR / RFID / Biometric)" },
					{ label: "Class attendance owner" },
					{ label: "Subject attendance owner" },
					{ label: "Staff attendance supervisor" }
				]
			},
			{
				title: "Timetable allocation",
				tiles: [
					{
						label: "Weekly grid (drag & drop)",
						to: "/allocations/timetable"
					},
					{
						label: "Teacher-centric view",
						to: "/allocations/timetable/teachers"
					},
					{
						label: "Class-centric view",
						to: "/allocations/timetable/classes"
					},
					{
						label: "Conflict detection",
						to: "/allocations/timetable",
						badge: "auto"
					}
				]
			}
		]
	});
}
//#endregion
export { AllocationsHub as component };
