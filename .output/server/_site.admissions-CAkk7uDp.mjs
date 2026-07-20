import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { Dt as ArrowRight, L as ListChecks, U as IndianRupee, at as CircleCheck, it as CircleQuestionMark, q as FileText } from "./_libs/lucide-react.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as PageHero } from "./_ssr/page-hero-Cf4jUMk8.mjs";
import { t as AdmissionCTA } from "./_ssr/admission-cta-DrZ5nRRh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.admissions-CAkk7uDp.js
var import_jsx_runtime = require_jsx_runtime();
var steps = [
	"Enquiry",
	"Campus Visit",
	"Application",
	"Documents",
	"Interaction",
	"Selection",
	"Fee Payment",
	"Confirmation"
];
var cards = [
	{
		title: "Admission Process",
		to: "/admissions/process",
		icon: ListChecks,
		description: "The step-by-step journey from enquiry to enrolment."
	},
	{
		title: "Eligibility",
		to: "/admissions/eligibility",
		icon: CircleCheck,
		description: "Age criteria and documents required for each grade."
	},
	{
		title: "Fee Structure",
		to: "/admissions/fee-structure",
		icon: IndianRupee,
		description: "Transparent fee details for the academic year."
	},
	{
		title: "FAQ",
		to: "/admissions/faq",
		icon: CircleQuestionMark,
		description: "Answers to the questions we hear most often."
	}
];
function AdmissionsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			title: "Admissions 2026-27 are open",
			subtitle: "A warm welcome to families considering Vidyalaya. Learn about our program and apply online.",
			breadcrumbs: [{
				label: "Home",
				to: "/"
			}, { label: "Admissions" }],
			image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=2000&q=80",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "lg",
					className: "h-11",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/admissions/apply",
						children: ["Apply online ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "lg",
					variant: "outline",
					className: "h-11 border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						children: "Book a campus visit"
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-7xl px-4 py-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: c.to,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "h-full p-5 transition-shadow hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 font-semibold",
								children: c.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-sm text-muted-foreground",
								children: c.description
							})
						]
					})
				}, c.to))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-border/60 bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold tracking-tight",
					children: "Admission process at a glance"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-4",
					children: steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs font-semibold text-primary",
							children: ["Step ", i + 1]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-semibold",
							children: s
						})]
					}, s))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-4 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-bold tracking-tight",
				children: "Documents required"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 grid gap-2 text-sm sm:grid-cols-2",
				children: [
					"Completed application form",
					"Student's birth certificate",
					"Passport-size photographs (4)",
					"Previous school report card",
					"Transfer certificate (if applicable)",
					"Aadhaar card of student and parents",
					"Address proof",
					"Medical certificate"
				].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-2 rounded-lg border bg-card p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4 text-primary" }),
						" ",
						d
					]
				}, d))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmissionCTA, {})
	] });
}
//#endregion
export { AdmissionsPage as component };
