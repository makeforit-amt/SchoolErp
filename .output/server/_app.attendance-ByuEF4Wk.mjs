import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { b as Save } from "./_libs/lucide-react.mjs";
import { a as students, i as getTodayAttendance, t as classSections } from "./_ssr/mock-data-eQ14ph9b.mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-Dg1urBTx.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.attendance-ByuEF4Wk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUSES = [
	"Present",
	"Absent",
	"Late",
	"Leave"
];
var statusTone = {
	Present: "bg-success/15 text-success border-success/30",
	Absent: "bg-destructive/15 text-destructive border-destructive/30",
	Late: "bg-warning/25 text-warning-foreground border-warning/40",
	Leave: "bg-muted text-muted-foreground border-border"
};
function AttendancePage() {
	const [section, setSection] = (0, import_react.useState)(classSections[0]);
	const [cls, sec] = section.split("-");
	const initial = (0, import_react.useMemo)(() => {
		const rows = getTodayAttendance(cls, sec);
		return Object.fromEntries(rows.map((r) => [r.studentId, r.status]));
	}, [cls, sec]);
	const [marks, setMarks] = (0, import_react.useState)(initial);
	(0, import_react.useMemo)(() => setMarks(initial), [initial]);
	const list = students.filter((s) => s.className === cls && s.section === sec);
	const counts = STATUSES.map((st) => ({
		st,
		n: Object.values(marks).filter((v) => v === st).length
	}));
	function setAll(st) {
		setMarks(Object.fromEntries(list.map((s) => [s.id, st])));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Attendance",
		description: `Today · ${(/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
			weekday: "long",
			day: "numeric",
			month: "long"
		})}`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }), " Save Attendance"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted-foreground",
						children: "Class"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: section,
						onValueChange: setSection,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: classSections.map((cs) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: cs,
							children: cs
						}, cs)) })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ml-auto flex flex-wrap items-center gap-2",
					children: counts.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						className: statusTone[c.st],
						children: [
							c.st,
							": ",
							c.n
						]
					}, c.st))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground self-center mr-1",
					children: "Bulk mark:"
				}), STATUSES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					onClick: () => setAll(st),
					children: ["All ", st]
				}, st))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 overflow-x-auto rounded-md border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "w-16",
						children: "Roll"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Name" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "w-64 text-right",
						children: "Status"
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [list.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-mono text-xs",
						children: s.rollNo
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-medium",
						children: s.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex gap-1 rounded-md border p-0.5",
							children: STATUSES.map((st) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setMarks((m) => ({
										...m,
										[s.id]: st
									})),
									className: `rounded px-2 py-1 text-xs font-medium transition ${marks[s.id] === st ? statusTone[st] + " border" : "text-muted-foreground hover:bg-muted"}`,
									children: st[0]
								}, st);
							})
						})
					})
				] }, s.id)), list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 3,
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "No students in this section."
				}) }) : null] })] })
			})
		]
	})] });
}
//#endregion
export { AttendancePage as component };
