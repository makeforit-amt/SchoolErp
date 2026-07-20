import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { C as Plus, Ot as ArrowLeft, Q as Download } from "./_libs/lucide-react.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { n as CardContent, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
import { n as Route, t as CATEGORIES } from "./_app.master._category-5AbtXwjr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.master._category-Ag8JJM8j.js
var import_jsx_runtime = require_jsx_runtime();
function CategoryPage() {
	const { category } = Route.useParams();
	const def = CATEGORIES[category];
	if (!def) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		variant: "ghost",
		size: "sm",
		className: "mb-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/master",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Back to Master Hub"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Coming soon",
		description: `The "${category}" master is scaffolded and will be enabled shortly.`
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "ghost",
			size: "sm",
			className: "mb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/master",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Master Hub"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: def.title,
			description: def.description,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Export"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add"]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [def.columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: c }, c)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "w-32 text-right",
				children: "Actions"
			})] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: def.rows.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [row.map((cell, ci) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: ci === 0 ? "font-mono text-xs" : "",
				children: ci === row.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: cell === "Active" || cell === "Current" ? "default" : "secondary",
					children: cell
				}) : cell
			}, ci)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-right",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					children: "Edit"
				})
			})] }, i)) })] })
		}) })
	] });
}
//#endregion
export { CategoryPage as component };
