import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { n as erpOverview } from "./_ssr/erp-data-P2hiR_mN.mjs";
import { t as ModuleHub } from "./_ssr/module-hub-BmDuzpIJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.master-Bkuy__S3.js
var import_jsx_runtime = require_jsx_runtime();
function MasterHub() {
	const o = erpOverview();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleHub, {
		title: "Master Data Hub",
		description: "Centralised institutional reference data — shared across every AVT NOVA module.",
		kpis: [
			{
				label: "Master Categories",
				value: 34
			},
			{
				label: "Active Schools",
				value: o.schools
			},
			{
				label: "Classes",
				value: o.classes,
				hint: `${o.sections} sections`
			},
			{
				label: "Academic Years",
				value: o.academicYears
			}
		],
		sections: [
			{
				title: "Institution Masters",
				tiles: [
					{
						label: "Organization",
						to: "/master/organization"
					},
					{
						label: "Schools",
						to: "/master/organization"
					},
					{
						label: "Branches / Campuses",
						to: "/master/organization"
					},
					{
						label: "Academic Years",
						to: "/master/academic"
					},
					{
						label: "Boards",
						to: "/master/academic"
					},
					{
						label: "Mediums",
						to: "/master/academic"
					}
				]
			},
			{
				title: "Academic Masters",
				tiles: [
					{
						label: "Classes",
						to: "/master/academic",
						count: `14 classes`
					},
					{
						label: "Sections",
						to: "/master/academic",
						count: `${o.sections} sections`
					},
					{
						label: "Subjects",
						to: "/master/academic"
					},
					{
						label: "Subject Groups",
						to: "/master/academic"
					},
					{
						label: "Departments",
						to: "/master/academic"
					},
					{
						label: "Periods",
						to: "/master/academic"
					},
					{
						label: "Rooms & Buildings",
						to: "/master/academic"
					},
					{
						label: "Houses",
						to: "/master/academic"
					}
				]
			},
			{
				title: "People Masters",
				tiles: [
					{
						label: "Students",
						to: "/students",
						count: o.students
					},
					{
						label: "Parents",
						to: "/parents",
						count: o.parents
					},
					{
						label: "Teachers",
						to: "/teachers",
						count: o.teachers
					},
					{
						label: "Employees",
						to: "/employees",
						count: o.employees
					}
				]
			},
			{
				title: "HR Masters",
				tiles: [
					{ label: "Designations" },
					{ label: "Qualifications" },
					{ label: "Employment Types" },
					{ label: "Shifts" },
					{ label: "Leave Types" },
					{ label: "Holidays" }
				]
			},
			{
				title: "Fee Masters",
				tiles: [
					{ label: "Fee Types" },
					{ label: "Fee Categories" },
					{ label: "Fee Groups" },
					{ label: "Payment Modes" },
					{ label: "Concession Types" },
					{ label: "Scholarship Types" }
				]
			},
			{
				title: "Communication Masters",
				tiles: [
					{ label: "Notification Types" },
					{ label: "Templates" },
					{ label: "Audience Groups" }
				]
			},
			{
				title: "Other Masters",
				tiles: [
					{ label: "Religion" },
					{ label: "Community" },
					{ label: "Blood Group" },
					{ label: "Relationship" },
					{ label: "Occupation" },
					{ label: "Document Types" },
					{ label: "Category" },
					{ label: "Status" }
				]
			}
		]
	});
}
//#endregion
export { MasterHub as component };
