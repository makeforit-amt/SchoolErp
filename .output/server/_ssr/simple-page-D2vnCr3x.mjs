import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as PageHero } from "./page-hero-Cf4jUMk8.mjs";
import { t as AdmissionCTA } from "./admission-cta-DrZ5nRRh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/simple-page-D2vnCr3x.js
var import_jsx_runtime = require_jsx_runtime();
function SimplePage({ title, subtitle, image, breadcrumbs, children, cta = true, wide = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			title,
			subtitle,
			image,
			breadcrumbs
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: `mx-auto ${wide ? "max-w-7xl" : "max-w-4xl"} px-4 py-16`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-6 text-[15px] leading-relaxed text-foreground/85 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline",
				children
			})
		}),
		cta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmissionCTA, {})
	] });
}
//#endregion
export { SimplePage as t };
