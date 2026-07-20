import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { Ot as ArrowLeft, h as Sparkles } from "./_libs/lucide-react.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { n as CardContent, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { n as Route, t as MODULE_META } from "./_app.module._slug-DpOo2YfL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.module._slug-B-WATC5L.js
var import_jsx_runtime = require_jsx_runtime();
function ModulePage() {
	const { slug } = Route.useParams();
	const meta = MODULE_META[slug] ?? {
		title: slug,
		description: "This AVT NOVA module is scaffolded and will be wired progressively.",
		features: []
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "ghost",
			size: "sm",
			className: "mb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/dashboard",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Command Center"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: meta.title,
			description: meta.description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-2 text-sm text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), " Module scaffolded — data model and workflows are ready to be enabled."]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
				children: meta.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-md border bg-muted/30 p-3 text-sm font-medium",
					children: f
				}, f))
			})]
		}) })
	] });
}
//#endregion
export { ModulePage as component };
