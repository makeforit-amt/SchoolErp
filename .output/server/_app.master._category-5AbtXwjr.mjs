import { m as createFileRoute, p as lazyRouteComponent } from "./_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.master._category-5AbtXwjr.js
var CATEGORIES = {
	organization: {
		title: "Organization, Schools & Branches",
		description: "Institutional hierarchy that scopes every AVT NOVA record.",
		columns: [
			"Code",
			"Name",
			"Type",
			"Location",
			"Status"
		],
		rows: [
			[
				"ORG-001",
				"AVT NOVA Trust",
				"Organization",
				"Karaikal",
				"Active"
			],
			[
				"SCH-001",
				"Vidyalaya Public School",
				"School",
				"Main Campus",
				"Active"
			],
			[
				"BR-001",
				"Main Campus",
				"Branch",
				"Karaikal",
				"Active"
			],
			[
				"BR-002",
				"North Campus",
				"Branch",
				"Nagapattinam",
				"Active"
			],
			[
				"BR-003",
				"City Extension",
				"Branch",
				"Puducherry",
				"Draft"
			]
		]
	},
	academic: {
		title: "Academic Setup",
		description: "Boards, mediums, classes, sections, subjects, periods, rooms and houses.",
		columns: [
			"Code",
			"Name",
			"Type",
			"Applies To",
			"Status"
		],
		rows: [
			[
				"AY-2526",
				"2025-26",
				"Academic Year",
				"All Branches",
				"Current"
			],
			[
				"AY-2627",
				"2026-27",
				"Academic Year",
				"All Branches",
				"Planned"
			],
			[
				"BRD-CBSE",
				"CBSE",
				"Board",
				"Grades I–XII",
				"Active"
			],
			[
				"MED-EN",
				"English",
				"Medium",
				"All",
				"Active"
			],
			[
				"CLS-X",
				"Grade X",
				"Class",
				"Secondary",
				"Active"
			],
			[
				"SEC-XA",
				"X-A",
				"Section",
				"Grade X",
				"Active"
			],
			[
				"SUB-MAT",
				"Mathematics",
				"Subject",
				"VI–XII",
				"Active"
			],
			[
				"SUB-SCI",
				"General Science",
				"Subject",
				"VI–VIII",
				"Active"
			],
			[
				"PER-P1",
				"Period 1",
				"Period",
				"08:30 – 09:15",
				"Active"
			],
			[
				"ROOM-101",
				"Room 101",
				"Room",
				"Ground floor",
				"Active"
			],
			[
				"HSE-RED",
				"Red House",
				"House",
				"All students",
				"Active"
			]
		]
	}
};
var $$splitComponentImporter = () => import("./_app.master._category-Ag8JJM8j.mjs");
var Route = createFileRoute("/_app/master/$category")({
	head: ({ params }) => ({ meta: [{ title: `${CATEGORIES[params.category]?.title ?? "Master"} — AVT NOVA` }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as n, CATEGORIES as t };
