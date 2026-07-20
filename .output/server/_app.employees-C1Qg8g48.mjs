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
import { n as employeeRepo } from "./_ssr/erp-store-BnHeydjc.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.employees-C1Qg8g48.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EmployeesPage() {
	const employees = employeeRepo.useAll();
	const [q, setQ] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("");
	const cats = Array.from(new Set(employees.map((e) => e.category)));
	const filtered = (0, import_react.useMemo)(() => {
		const s = q.trim().toLowerCase();
		return employees.filter((e) => (!cat || e.category === cat) && (!s || e.name.toLowerCase().includes(s) || e.employeeId.toLowerCase().includes(s) || e.department.toLowerCase().includes(s)));
	}, [
		q,
		cat,
		employees
	]);
	function toggle(id, active) {
		if (!window.confirm(active ? "Mark employee Inactive?" : "Mark employee Active?")) return;
		employeeRepo.setStatus(id, active ? "Inactive" : "Active");
		toast.success(`Employee ${active ? "inactivated" : "activated"}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Employees",
			description: `${employees.length} employees across teaching, administrative, transport and support roles.`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				onClick: () => toast.success("Export queued"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Export"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/employees/new",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add Employee"]
				})
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Search name, ID, department…",
					className: "pl-9"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: cat === "" ? "default" : "outline",
					size: "sm",
					onClick: () => setCat(""),
					children: "All"
				}), cats.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: cat === c ? "default" : "outline",
					size: "sm",
					onClick: () => setCat(c),
					children: c
				}, c))]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Emp ID" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Name" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Category" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Department" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Designation" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Shift" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Attendance" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.slice(0, 60).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "font-mono text-xs",
				children: e.employeeId
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "font-medium",
				children: e.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: "outline",
				children: e.category
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: e.department }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: e.designation }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: e.shift }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [e.attendancePct, "%"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => toggle(e.id, e.status === "Active"),
				className: "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs hover:bg-accent",
				children: [
					e.status === "Active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5 text-destructive" }),
					" ",
					e.status
				]
			}) })
		] }, e.id)) })] }) })
	] });
}
//#endregion
export { EmployeesPage as component };
