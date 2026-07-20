import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { Ot as ArrowLeft, y as Search } from "./_libs/lucide-react.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { o as teacherRepo, t as allocationRepo } from "./_ssr/erp-store-BnHeydjc.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.allocations.timetable.teachers-CA-7zXom.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TeacherTimetableView() {
	const teachers = teacherRepo.useAll();
	const allocations = allocationRepo.useAll();
	const [q, setQ] = (0, import_react.useState)("");
	const filtered = teachers.filter((t) => !q.trim() || t.name.toLowerCase().includes(q.toLowerCase()) || t.department.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "ghost",
			size: "sm",
			className: "mb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/allocations",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Allocation Center"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Teacher-Centric Timetable",
			description: "Every teacher · allocated periods · remaining capacity · conflicts."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mb-4 p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Search teacher or department…",
					className: "pl-9"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Teacher" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Emp ID" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Department" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Subjects" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Classes" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Allocated" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Max" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Remaining" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.map((t) => {
			const allocated = allocations.filter((a) => a.teacherId === t.id).reduce((s, a) => s + a.periodsPerWeek, 0);
			const max = 32;
			const remaining = Math.max(0, max - allocated);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-medium",
					children: t.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-mono text-xs",
					children: t.employeeId
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: t.department }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-xs",
					children: t.subjects.join(", ")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-xs",
					children: t.classes.join(", ")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: allocated > max ? "font-semibold text-destructive" : "font-semibold",
					children: allocated
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: max }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
					variant: remaining === 0 ? "secondary" : "outline",
					children: [remaining, " free"]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: t.status === "Active" ? "default" : "secondary",
					children: t.status
				}) })
			] }, t.id);
		}) })] }) })
	] });
}
//#endregion
export { TeacherTimetableView as component };
