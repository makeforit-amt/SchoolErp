import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { C as Plus, Q as Download, dt as Check, r as X, y as Search } from "./_libs/lucide-react.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { o as teacherRepo } from "./_ssr/erp-store-BnHeydjc.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.teachers-BKduc_tA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TeachersPage() {
	const teachers = teacherRepo.useAll();
	const [q, setQ] = (0, import_react.useState)("");
	const filtered = (0, import_react.useMemo)(() => {
		const s = q.trim().toLowerCase();
		if (!s) return teachers;
		return teachers.filter((t) => t.name.toLowerCase().includes(s) || t.department.toLowerCase().includes(s) || t.employeeId.toLowerCase().includes(s) || t.subjects.join(",").toLowerCase().includes(s));
	}, [q, teachers]);
	function toggle(id, active) {
		if (!window.confirm(active ? "Mark teacher Inactive?" : "Mark teacher Active?")) return;
		teacherRepo.setStatus(id, active ? "Inactive" : "Active");
		toast.success(`Teacher ${active ? "inactivated" : "activated"}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Teachers",
			description: `${teachers.length} teachers · ${teachers.filter((t) => t.isClassTeacher).length} class teachers.`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				onClick: () => toast.success("Export queued"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Export"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/teachers/new",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add Teacher"]
				})
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex items-center gap-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Search teacher, department, subject…",
					className: "pl-9"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Emp ID" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Name" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Department" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Designation" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Subjects" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Classes" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Workload" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Attendance" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "text-right",
				children: "Actions"
			})
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "font-mono text-xs",
				children: t.employeeId
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
				className: "font-medium",
				children: [t.name, t.isClassTeacher ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
					variant: "outline",
					className: "ml-2 text-[10px]",
					children: ["CT · ", t.classTeacherOf]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: t.department }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: t.designation }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-xs",
				children: t.subjects.join(", ")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-xs",
				children: t.classes.join(", ")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [t.workloadPerWeek, "/wk"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [t.attendancePct, "%"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => toggle(t.id, t.status === "Active"),
				className: "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs hover:bg-accent",
				children: [
					t.status === "Active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5 text-destructive" }),
					" ",
					t.status
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-right",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/teachers/$id",
						params: { id: t.id },
						children: "View"
					})
				})
			})
		] }, t.id)) })] }) })
	] });
}
//#endregion
export { TeachersPage as component };
