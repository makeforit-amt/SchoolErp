import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { s as leadership } from "./_ssr/website-AcVUrjD-.mjs";
import { t as PageHero } from "./_ssr/page-hero-Cf4jUMk8.mjs";
import { t as AdmissionCTA } from "./_ssr/admission-cta-DrZ5nRRh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.leadership-BiRUKZcj.js
var import_jsx_runtime = require_jsx_runtime();
function LeadershipPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			title: "Leadership Team",
			subtitle: "Meet the people who guide our school with purpose and care.",
			breadcrumbs: [
				{
					label: "Home",
					to: "/"
				},
				{
					label: "About",
					to: "/about"
				},
				{ label: "Leadership" }
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-7xl px-4 py-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: leadership.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "overflow-hidden pt-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-[4/5] overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: l.image,
							alt: l.name,
							className: "h-full w-full object-cover",
							loading: "lazy"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-semibold uppercase tracking-wider text-primary",
								children: l.role
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-semibold",
								children: l.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: [
									"\"",
									l.message,
									"\""
								]
							})
						]
					})]
				}, l.name))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmissionCTA, {})
	] });
}
//#endregion
export { LeadershipPage as component };
