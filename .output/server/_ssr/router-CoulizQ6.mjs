import { r as __toESM } from "../_runtime.mjs";
import { t as DEFAULT_TENANT } from "./tenants-W3C3hIfZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as TenantProvider } from "./tenant-context-DpM-ZCBk.mjs";
import { t as Button } from "./button-PJVP9td7.mjs";
import { Ot as ArrowLeft, u as TriangleAlert } from "../_libs/lucide-react.mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./page-header-Cnbh0Y7f.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-BXjpJ96D.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Route$71 } from "../_app.dashboard._role-t8qfIhV2.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$72 } from "../_app.fees.student._id.admission-Bl_8Kty1.mjs";
import { n as Route$73 } from "../_app.master._category-5AbtXwjr.mjs";
import { n as Route$74 } from "../_app.module._slug-DpOo2YfL.mjs";
import { t as Route$75 } from "../_app.parents._id-BxV-MnHS.mjs";
import { t as Route$76 } from "../_app.students._id-C4-JXmXd.mjs";
import { t as Route$77 } from "../_app.teachers._id-0UMGsBpC.mjs";
import { t as Route$78 } from "../_site.academics._stage-BpkFj6p8.mjs";
import { t as Route$79 } from "../_site.policies._policy-CkGyNXlA.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CoulizQ6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var styles_default = "/assets/styles-SavJPEcB.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$70 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "AVT NOVA | School ERP" },
			{
				name: "description",
				content: "AVT NOVA — Smart School ERP & Education Management Platform."
			},
			{
				property: "og:title",
				content: "AVT NOVA"
			},
			{
				property: "og:description",
				content: "Smart School ERP & Education Management Platform."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}, {
			rel: "icon",
			href: "/favicon.ico",
			type: "image/x-icon"
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$70.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TenantProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-right"
		})] })
	});
}
var $$splitComponentImporter$68 = () => import("../_site-CkFVRnb9.mjs");
var Route$69 = createFileRoute("/_site")({ component: lazyRouteComponent($$splitComponentImporter$68, "component") });
var $$splitComponentImporter$67 = () => import("../_auth-BRB8I6BO.mjs");
var Route$68 = createFileRoute("/_auth")({ component: lazyRouteComponent($$splitComponentImporter$67, "component") });
var $$splitComponentImporter$66 = () => import("../_app-C-amcnZj.mjs");
var Route$67 = createFileRoute("/_app")({ component: lazyRouteComponent($$splitComponentImporter$66, "component") });
var $$splitComponentImporter$65 = () => import("../_site.index-CMluQ-GG.mjs");
var Route$66 = createFileRoute("/_site/")({
	head: () => ({ meta: [
		{ title: `${DEFAULT_TENANT.name} — ${DEFAULT_TENANT.motto}` },
		{
			name: "description",
			content: `${DEFAULT_TENANT.name}: CBSE-affiliated school in ${DEFAULT_TENANT.address.city}. Admissions open for ${DEFAULT_TENANT.academicYear}. Explore academics, campus life and apply online.`
		},
		{
			property: "og:title",
			content: DEFAULT_TENANT.name
		},
		{
			property: "og:description",
			content: `A premier CBSE-affiliated school. ${DEFAULT_TENANT.motto}.`
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:image",
			content: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$65, "component")
});
var $$splitComponentImporter$64 = () => import("../_site.vision-mission-CVjOav6T.mjs");
var Route$65 = createFileRoute("/_site/vision-mission")({
	head: () => ({ meta: [{ title: "Vision & Mission — Vidyalaya" }, {
		name: "description",
		content: "Our vision, mission and guiding values."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$64, "component")
});
var $$splitComponentImporter$63 = () => import("../_site.virtual-tour-Daj6fU-9.mjs");
var Route$64 = createFileRoute("/_site/virtual-tour")({
	head: () => ({ meta: [{ title: "Virtual Tour — Vidyalaya" }, {
		name: "description",
		content: "Walk through campus online."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$63, "component")
});
var $$splitComponentImporter$62 = () => import("../_site.video-gallery-Br_BAuZX.mjs");
var Route$63 = createFileRoute("/_site/video-gallery")({
	head: () => ({ meta: [{ title: "Video Gallery — Vidyalaya" }, {
		name: "description",
		content: "Watch campus stories."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$62, "component")
});
var $$splitComponentImporter$61 = () => import("../_site.transport-Q1gq8Mjg.mjs");
var Route$62 = createFileRoute("/_site/transport")({
	head: () => ({ meta: [{ title: "Transport — Vidyalaya" }, {
		name: "description",
		content: "Safe school transport across the city."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$61, "component")
});
var $$splitComponentImporter$60 = () => import("../_site.toppers-DxEaqU8V.mjs");
var Route$61 = createFileRoute("/_site/toppers")({
	head: () => ({ meta: [{ title: "Our Toppers — Vidyalaya" }, {
		name: "description",
		content: "Celebrating our students' successes."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$60, "component")
});
var $$splitComponentImporter$59 = () => import("../_site.terms-DZx_kL3p.mjs");
var Route$60 = createFileRoute("/_site/terms")({
	head: () => ({ meta: [{ title: "Terms of Use — Vidyalaya" }, {
		name: "description",
		content: "Website terms and conditions."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$59, "component")
});
var $$splitComponentImporter$58 = () => import("../_site.student-safety-B3FrNDeq.mjs");
var Route$59 = createFileRoute("/_site/student-safety")({
	head: () => ({ meta: [{ title: "Student Safety — Vidyalaya" }, {
		name: "description",
		content: "Our safety policies and protocols."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$58, "component")
});
var $$splitComponentImporter$57 = () => import("../_site.sports-DLwTUYc-.mjs");
var Route$58 = createFileRoute("/_site/sports")({
	head: () => ({ meta: [{ title: "Sports — Vidyalaya" }, {
		name: "description",
		content: "20+ disciplines and expert coaching."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$57, "component")
});
var $$splitComponentImporter$56 = () => import("../_site.public-disclosure-BoI1lbfC.mjs");
var Route$57 = createFileRoute("/_site/public-disclosure")({
	head: () => ({ meta: [{ title: "Public Disclosure — Vidyalaya" }, {
		name: "description",
		content: "Mandatory disclosure and public information."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$56, "component")
});
var $$splitComponentImporter$55 = () => import("../_site.privacy-BAmgR9pv.mjs");
var Route$56 = createFileRoute("/_site/privacy")({
	head: () => ({ meta: [{ title: "Privacy Policy — Vidyalaya" }, {
		name: "description",
		content: "How we handle your information."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$55, "component")
});
var $$splitComponentImporter$54 = () => import("../_site.principal-message-BQIO7HvP.mjs");
var Route$55 = createFileRoute("/_site/principal-message")({
	head: () => ({ meta: [{ title: "Principal's Message — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$54, "component")
});
var $$splitComponentImporter$53 = () => import("../_site.policies-BH2Qmdvk.mjs");
var Route$54 = createFileRoute("/_site/policies")({
	head: () => ({ meta: [{ title: "Policies — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$53, "component")
});
var $$splitComponentImporter$52 = () => import("../_site.news-B0sLvNtJ.mjs");
var Route$53 = createFileRoute("/_site/news")({
	head: () => ({ meta: [{ title: "News — Vidyalaya" }, {
		name: "description",
		content: "Latest news from campus."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$52, "component")
});
var $$splitComponentImporter$51 = () => import("../_site.mandatory-disclosure-Dlpmt3px.mjs");
var Route$52 = createFileRoute("/_site/mandatory-disclosure")({
	head: () => ({ meta: [{ title: "Mandatory Disclosure — Vidyalaya" }, {
		name: "description",
		content: "CBSE mandatory public disclosure."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$51, "component")
});
var $$splitComponentImporter$50 = () => import("../_site.library-1rBN_QHQ.mjs");
var Route$51 = createFileRoute("/_site/library")({
	head: () => ({ meta: [{ title: "Library — Vidyalaya" }, {
		name: "description",
		content: "A digital and physical library for every learner."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$50, "component")
});
var $$splitComponentImporter$49 = () => import("../_site.leadership-BiRUKZcj.mjs");
var Route$50 = createFileRoute("/_site/leadership")({
	head: () => ({ meta: [{ title: "Leadership Team — Vidyalaya" }, {
		name: "description",
		content: "Meet the leaders who guide our school."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$49, "component")
});
var $$splitComponentImporter$48 = () => import("../_site.labs-C-EpbLgd.mjs");
var Route$49 = createFileRoute("/_site/labs")({
	head: () => ({ meta: [{ title: "Laboratories — Vidyalaya" }, {
		name: "description",
		content: "Science, computing and language labs."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$48, "component")
});
var $$splitComponentImporter$47 = () => import("../_site.infrastructure-D2RFwBGD.mjs");
var Route$48 = createFileRoute("/_site/infrastructure")({
	head: () => ({ meta: [{ title: "Infrastructure — Vidyalaya" }, {
		name: "description",
		content: "Our modern campus infrastructure."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$47, "component")
});
var $$splitComponentImporter$46 = () => import("../_site.houses-UJ0yoBUZ.mjs");
var Route$47 = createFileRoute("/_site/houses")({
	head: () => ({ meta: [{ title: "Houses — Vidyalaya" }, {
		name: "description",
		content: "The four Vidyalaya houses."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$46, "component")
});
var $$splitComponentImporter$45 = () => import("../_site.hostel-cJsI3B9E.mjs");
var Route$46 = createFileRoute("/_site/hostel")({
	head: () => ({ meta: [{ title: "Hostel — Vidyalaya" }, {
		name: "description",
		content: "A safe home away from home."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$45, "component")
});
var $$splitComponentImporter$44 = () => import("../_site.history-Cv8vp9N2.mjs");
var Route$45 = createFileRoute("/_site/history")({
	head: () => ({ meta: [{ title: "Our History — Vidyalaya Public School" }, {
		name: "description",
		content: "Four decades of educating young minds — a brief history of our school."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$44, "component")
});
var $$splitComponentImporter$43 = () => import("../_site.health-counselling-CXl7eKnr.mjs");
var Route$44 = createFileRoute("/_site/health-counselling")({
	head: () => ({ meta: [{ title: "Health & Counselling — Vidyalaya" }, {
		name: "description",
		content: "Physical and emotional wellbeing."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$43, "component")
});
var $$splitComponentImporter$42 = () => import("../_site.gallery-Djt5n07o.mjs");
var Route$43 = createFileRoute("/_site/gallery")({
	head: () => ({ meta: [{ title: "Gallery — Vidyalaya" }, {
		name: "description",
		content: "Moments from campus life."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$42, "component")
});
var $$splitComponentImporter$41 = () => import("../_site.founder-message-TNJd9n8U.mjs");
var Route$42 = createFileRoute("/_site/founder-message")({
	head: () => ({ meta: [{ title: "Founder's Message — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$41, "component")
});
var $$splitComponentImporter$40 = () => import("../_site.facilities-CQKf3Wpw.mjs");
var Route$41 = createFileRoute("/_site/facilities")({
	head: () => ({ meta: [{ title: "Facilities — Vidyalaya" }, {
		name: "description",
		content: "Infrastructure that supports great learning."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$40, "component")
});
var $$splitComponentImporter$39 = () => import("../_site.events-D0QR7BnK.mjs");
var Route$40 = createFileRoute("/_site/events")({
	head: () => ({ meta: [{ title: "Events — Vidyalaya" }, {
		name: "description",
		content: "Upcoming and past school events."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$39, "component")
});
var $$splitComponentImporter$38 = () => import("../_site.downloads-D1SH5YoE.mjs");
var Route$39 = createFileRoute("/_site/downloads")({
	head: () => ({ meta: [{ title: "Downloads — Vidyalaya" }, {
		name: "description",
		content: "Forms, brochures and documents."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$38, "component")
});
var $$splitComponentImporter$37 = () => import("../_site.creative-arts-sc1lrDjM.mjs");
var Route$38 = createFileRoute("/_site/creative-arts")({
	head: () => ({ meta: [{ title: "Creative Arts — Vidyalaya" }, {
		name: "description",
		content: "Visual and performing arts at Vidyalaya."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$37, "component")
});
var $$splitComponentImporter$36 = () => import("../_site.correspondent-message-BNYajWBb.mjs");
var Route$37 = createFileRoute("/_site/correspondent-message")({
	head: () => ({ meta: [{ title: "Correspondent's Message — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$36, "component")
});
var $$splitComponentImporter$35 = () => import("../_site.contact-C2Ihtzls.mjs");
var Route$36 = createFileRoute("/_site/contact")({
	head: () => ({ meta: [{ title: "Contact Us — Vidyalaya" }, {
		name: "description",
		content: "We'd love to hear from you."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$35, "component")
});
var $$splitComponentImporter$34 = () => import("../_site.clubs-D32BTrNO.mjs");
var Route$35 = createFileRoute("/_site/clubs")({
	head: () => ({ meta: [{ title: "Clubs — Vidyalaya" }, {
		name: "description",
		content: "Student-led communities of interest."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$34, "component")
});
var $$splitComponentImporter$33 = () => import("../_site.circulars-DEt20sSW.mjs");
var Route$34 = createFileRoute("/_site/circulars")({
	head: () => ({ meta: [{ title: "Circulars — Vidyalaya" }, {
		name: "description",
		content: "Official school communications."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$33, "component")
});
var $$splitComponentImporter$32 = () => import("../_site.chairman-message-BHzWDk55.mjs");
var Route$33 = createFileRoute("/_site/chairman-message")({
	head: () => ({ meta: [{ title: "Chairman's Message — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$32, "component")
});
var $$splitComponentImporter$31 = () => import("../_site.careers-CC3iX5H9.mjs");
var Route$32 = createFileRoute("/_site/careers")({
	head: () => ({ meta: [{ title: "Careers — Vidyalaya" }, {
		name: "description",
		content: "Join the Vidyalaya faculty and staff."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$31, "component")
});
var $$splitComponentImporter$30 = () => import("../_site.campus-life-B2pNHxak.mjs");
var Route$31 = createFileRoute("/_site/campus-life")({
	head: () => ({ meta: [{ title: "Campus Life — Vidyalaya" }, {
		name: "description",
		content: "A vibrant campus, every day."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$30, "component")
});
var $$splitComponentImporter$29 = () => import("../_site.alumni-Fd11aLSd.mjs");
var Route$30 = createFileRoute("/_site/alumni")({
	head: () => ({ meta: [{ title: "Alumni Network — Vidyalaya" }, {
		name: "description",
		content: "Vidyalaya graduates around the world."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("../_site.admissions-CAkk7uDp.mjs");
var Route$29 = createFileRoute("/_site/admissions")({
	head: () => ({ meta: [
		{ title: "Admissions — Vidyalaya" },
		{
			name: "description",
			content: "Applications open for 2026-27. Learn about our admission process, eligibility and fee structure."
		},
		{
			property: "og:title",
			content: "Admissions — Vidyalaya"
		},
		{
			property: "og:description",
			content: "Applications open for 2026-27."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$28, "component")
});
var $$splitComponentImporter$27 = () => import("../_site.achievements-YqNiYSWD.mjs");
var Route$28 = createFileRoute("/_site/achievements")({
	head: () => ({ meta: [{ title: "Achievements — Vidyalaya" }, {
		name: "description",
		content: "Recognition across academics, sports and the arts."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$27, "component")
});
var $$splitComponentImporter$26 = () => import("../_site.academics-C_yG5TKx.mjs");
var Route$27 = createFileRoute("/_site/academics")({
	head: () => ({ meta: [{ title: "Academics — Vidyalaya" }, {
		name: "description",
		content: "Our CBSE academic programs from Balvatika to Grade XII."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$26, "component")
});
var $$splitComponentImporter$25 = () => import("../_site.about-jFsvRhlX.mjs");
var Route$26 = createFileRoute("/_site/about")({
	head: () => ({ meta: [
		{ title: `About Us — ${DEFAULT_TENANT.name}` },
		{
			name: "description",
			content: `Learn about ${DEFAULT_TENANT.name}, our history, values and the community that shapes our students.`
		},
		{
			property: "og:title",
			content: `About ${DEFAULT_TENANT.name}`
		},
		{
			property: "og:description",
			content: "Four decades of academic excellence, character and community."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$25, "component")
});
var $$splitComponentImporter$24 = () => import("../_auth.verify-otp-Dds4j29V.mjs");
var Route$25 = createFileRoute("/_auth/verify-otp")({
	head: () => ({ meta: [{ title: "Verify OTP — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("../_auth.reset-password-Bp9nQ0rP.mjs");
var Route$24 = createFileRoute("/_auth/reset-password")({
	head: () => ({ meta: [{ title: "Reset Password — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("../_auth.login-BqDtFVzy.mjs");
var Route$23 = createFileRoute("/_auth/login")({
	head: () => ({ meta: [
		{ title: "Sign in — AVT NOVA" },
		{
			name: "description",
			content: "Sign in to the AVT NOVA secure portal."
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("../_auth.forgot-password-D5OJUjCi.mjs");
var Route$22 = createFileRoute("/_auth/forgot-password")({
	head: () => ({ meta: [{ title: "Forgot Password — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("../_app.teachers-BKduc_tA.mjs");
var Route$21 = createFileRoute("/_app/teachers")({
	head: () => ({ meta: [{ title: "Teachers — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("../_app.students-XtaX3Qjy.mjs");
var Route$20 = createFileRoute("/_app/students")({
	head: () => ({ meta: [{ title: "Students — AVT NOVA" }, {
		name: "description",
		content: "Student master records, admissions and status."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("../_app.reports-D0dIn-zW.mjs");
var Route$19 = createFileRoute("/_app/reports")({
	head: () => ({ meta: [{ title: "Report Center — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("../_app.ptm-DXt9S_On.mjs");
var Route$18 = createFileRoute("/_app/ptm")({
	head: () => ({ meta: [{ title: "PTM — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("../_app.parents-BqZKzAoV.mjs");
var Route$17 = createFileRoute("/_app/parents")({
	head: () => ({ meta: [{ title: "Parents — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("../_app.master-Bkuy__S3.mjs");
var Route$16 = createFileRoute("/_app/master")({
	head: () => ({ meta: [{ title: "Master Data — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("../_app.fees-COKPM33_.mjs");
var Route$15 = createFileRoute("/_app/fees")({
	head: () => ({ meta: [{ title: "Fees — AVT NOVA" }, {
		name: "description",
		content: "Fee invoices, collection and outstanding dues."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("../_app.employees-C1Qg8g48.mjs");
var Route$14 = createFileRoute("/_app/employees")({
	head: () => ({ meta: [{ title: "Employees — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("../_app.attendance-ByuEF4Wk.mjs");
var Route$13 = createFileRoute("/_app/attendance")({
	head: () => ({ meta: [{ title: "Attendance — AVT NOVA" }, {
		name: "description",
		content: "Daily class attendance with bulk marking."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("../_app.allocations-C7hUOU9K.mjs");
var Route$12 = createFileRoute("/_app/allocations")({
	head: () => ({ meta: [{ title: "Allocation Center — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("../_app.dashboard.index-C24P6r1t.mjs");
var Route$11 = createFileRoute("/_app/dashboard/")({
	head: () => ({ meta: [
		{ title: "Management Command Center — AVT NOVA" },
		{
			name: "description",
			content: "Executive overview: students, attendance, fees, admissions and approvals."
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("../_site.admissions.process-CDOEXrDu.mjs");
var Route$10 = createFileRoute("/_site/admissions/process")({
	head: () => ({ meta: [{ title: "Admission Process — Admissions — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("../_site.admissions.fee-structure-CqBW3b0W.mjs");
var Route$9 = createFileRoute("/_site/admissions/fee-structure")({
	head: () => ({ meta: [{ title: "Fee Structure — Admissions — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("../_site.admissions.faq-Ax8wUitJ.mjs");
var Route$8 = createFileRoute("/_site/admissions/faq")({
	head: () => ({ meta: [{ title: "Admissions FAQ — Admissions — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("../_site.admissions.eligibility-Ax6gXWuK.mjs");
var Route$7 = createFileRoute("/_site/admissions/eligibility")({
	head: () => ({ meta: [{ title: "Eligibility — Admissions — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("../_site.admissions.apply-B9c1ratL.mjs");
var Route$6 = createFileRoute("/_site/admissions/apply")({
	head: () => ({ meta: [{ title: "Apply Online — Admissions — Vidyalaya" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("../_app.teachers.new-Cw6hQJoD.mjs");
var Route$5 = createFileRoute("/_app/teachers/new")({
	head: () => ({ meta: [{ title: "Add Teacher — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("../_app.students.new-BnKS3_Ea.mjs");
var Route$4 = createFileRoute("/_app/students/new")({
	head: () => ({ meta: [{ title: "Add Student — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("../_app.employees.new-D15KPyyC.mjs");
var Route$3 = createFileRoute("/_app/employees/new")({
	head: () => ({ meta: [{ title: "Add Employee — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var Route$2 = createFileRoute("/_app/allocations/timetable")({
	head: () => ({ meta: [{ title: "Timetable Allocation — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: TimetableAllocation
});
var periods = [
	"P1 08:30",
	"P2 09:20",
	"P3 10:10",
	"P4 11:15",
	"P5 12:05",
	"P6 13:15",
	"P7 14:00",
	"P8 14:50"
];
var days = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var sample = {
	"Mon-P1": "Mathematics · Mr. Rao",
	"Mon-P2": "English · Mrs. Iyer",
	"Mon-P3": "Science · Ms. Menon",
	"Tue-P1": "Physics · Mr. Sundar",
	"Tue-P4": "Chemistry · Ms. Priya",
	"Wed-P2": "History · Mr. Verma",
	"Thu-P5": "Computer Sci · Mrs. Kavita",
	"Fri-P6": "PE · Mr. Karthik"
};
function TimetableAllocation() {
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
			title: "Timetable Allocation — Grade VIII-A",
			description: "Assign subjects, teachers and rooms. Conflicts are surfaced in real time.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "sm",
				children: "Copy week"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				children: "Publish"
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 grid gap-3 sm:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase text-muted-foreground",
						children: "Published"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xl font-semibold",
						children: "32"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase text-muted-foreground",
						children: "Draft"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xl font-semibold",
						children: "6"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase text-muted-foreground",
						children: "Conflicts"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 flex items-center gap-1 text-xl font-semibold text-amber-600",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4" }), " 2"]
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase text-muted-foreground",
						children: "Unallocated"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xl font-semibold",
						children: "4"
					})]
				}) })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "text-base",
			children: "Weekly grid"
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "min-w-full border-collapse text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "border-b p-2 text-left font-medium text-muted-foreground",
					children: "Period"
				}), days.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "border-b p-2 text-left font-medium text-muted-foreground",
					children: d
				}, d))] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: periods.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "border-b p-2 font-mono text-muted-foreground",
					children: p
				}), days.map((d) => {
					const val = sample[`${d}-${p.split(" ")[0]}`];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "border-b p-2",
						children: val ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded border border-primary/30 bg-primary/5 p-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: val.split(" · ")[0]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-muted-foreground",
								children: val.split(" · ")[1]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded border border-dashed p-1.5 text-[10px] text-muted-foreground",
							children: "+ Assign"
						})
					}, d);
				})] }, p)) })]
			})
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Conflicts"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between rounded border border-amber-500/40 bg-amber-500/5 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: "Teacher double booking"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Mr. Rao is scheduled for VIII-A and IX-B on Wed P3."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "destructive",
						children: "Resolve"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between rounded border border-amber-500/40 bg-amber-500/5 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: "Room clash"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Physics Lab 1 booked twice on Thu P5."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "destructive",
						children: "Resolve"
					})]
				})]
			})]
		})
	] });
}
var $$splitComponentImporter$1 = () => import("../_app.allocations.timetable.teachers-CA-7zXom.mjs");
var Route$1 = createFileRoute("/_app/allocations/timetable/teachers")({
	head: () => ({ meta: [{ title: "Teacher Timetables — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_app.allocations.timetable.classes-DVFFQUiL.mjs");
var Route = createFileRoute("/_app/allocations/timetable/classes")({
	head: () => ({ meta: [{ title: "Class Timetables — AVT NOVA" }, {
		name: "robots",
		content: "noindex"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var SiteRoute = Route$69.update({
	id: "/_site",
	getParentRoute: () => Route$70
});
var AuthRoute = Route$68.update({
	id: "/_auth",
	getParentRoute: () => Route$70
});
var AppRoute = Route$67.update({
	id: "/_app",
	getParentRoute: () => Route$70
});
var SiteIndexRoute = Route$66.update({
	id: "/",
	path: "/",
	getParentRoute: () => SiteRoute
});
var SiteVisionMissionRoute = Route$65.update({
	id: "/vision-mission",
	path: "/vision-mission",
	getParentRoute: () => SiteRoute
});
var SiteVirtualTourRoute = Route$64.update({
	id: "/virtual-tour",
	path: "/virtual-tour",
	getParentRoute: () => SiteRoute
});
var SiteVideoGalleryRoute = Route$63.update({
	id: "/video-gallery",
	path: "/video-gallery",
	getParentRoute: () => SiteRoute
});
var SiteTransportRoute = Route$62.update({
	id: "/transport",
	path: "/transport",
	getParentRoute: () => SiteRoute
});
var SiteToppersRoute = Route$61.update({
	id: "/toppers",
	path: "/toppers",
	getParentRoute: () => SiteRoute
});
var SiteTermsRoute = Route$60.update({
	id: "/terms",
	path: "/terms",
	getParentRoute: () => SiteRoute
});
var SiteStudentSafetyRoute = Route$59.update({
	id: "/student-safety",
	path: "/student-safety",
	getParentRoute: () => SiteRoute
});
var SiteSportsRoute = Route$58.update({
	id: "/sports",
	path: "/sports",
	getParentRoute: () => SiteRoute
});
var SitePublicDisclosureRoute = Route$57.update({
	id: "/public-disclosure",
	path: "/public-disclosure",
	getParentRoute: () => SiteRoute
});
var SitePrivacyRoute = Route$56.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => SiteRoute
});
var SitePrincipalMessageRoute = Route$55.update({
	id: "/principal-message",
	path: "/principal-message",
	getParentRoute: () => SiteRoute
});
var SitePoliciesRoute = Route$54.update({
	id: "/policies",
	path: "/policies",
	getParentRoute: () => SiteRoute
});
var SiteNewsRoute = Route$53.update({
	id: "/news",
	path: "/news",
	getParentRoute: () => SiteRoute
});
var SiteMandatoryDisclosureRoute = Route$52.update({
	id: "/mandatory-disclosure",
	path: "/mandatory-disclosure",
	getParentRoute: () => SiteRoute
});
var SiteLibraryRoute = Route$51.update({
	id: "/library",
	path: "/library",
	getParentRoute: () => SiteRoute
});
var SiteLeadershipRoute = Route$50.update({
	id: "/leadership",
	path: "/leadership",
	getParentRoute: () => SiteRoute
});
var SiteLabsRoute = Route$49.update({
	id: "/labs",
	path: "/labs",
	getParentRoute: () => SiteRoute
});
var SiteInfrastructureRoute = Route$48.update({
	id: "/infrastructure",
	path: "/infrastructure",
	getParentRoute: () => SiteRoute
});
var SiteHousesRoute = Route$47.update({
	id: "/houses",
	path: "/houses",
	getParentRoute: () => SiteRoute
});
var SiteHostelRoute = Route$46.update({
	id: "/hostel",
	path: "/hostel",
	getParentRoute: () => SiteRoute
});
var SiteHistoryRoute = Route$45.update({
	id: "/history",
	path: "/history",
	getParentRoute: () => SiteRoute
});
var SiteHealthCounsellingRoute = Route$44.update({
	id: "/health-counselling",
	path: "/health-counselling",
	getParentRoute: () => SiteRoute
});
var SiteGalleryRoute = Route$43.update({
	id: "/gallery",
	path: "/gallery",
	getParentRoute: () => SiteRoute
});
var SiteFounderMessageRoute = Route$42.update({
	id: "/founder-message",
	path: "/founder-message",
	getParentRoute: () => SiteRoute
});
var SiteFacilitiesRoute = Route$41.update({
	id: "/facilities",
	path: "/facilities",
	getParentRoute: () => SiteRoute
});
var SiteEventsRoute = Route$40.update({
	id: "/events",
	path: "/events",
	getParentRoute: () => SiteRoute
});
var SiteDownloadsRoute = Route$39.update({
	id: "/downloads",
	path: "/downloads",
	getParentRoute: () => SiteRoute
});
var SiteCreativeArtsRoute = Route$38.update({
	id: "/creative-arts",
	path: "/creative-arts",
	getParentRoute: () => SiteRoute
});
var SiteCorrespondentMessageRoute = Route$37.update({
	id: "/correspondent-message",
	path: "/correspondent-message",
	getParentRoute: () => SiteRoute
});
var SiteContactRoute = Route$36.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => SiteRoute
});
var SiteClubsRoute = Route$35.update({
	id: "/clubs",
	path: "/clubs",
	getParentRoute: () => SiteRoute
});
var SiteCircularsRoute = Route$34.update({
	id: "/circulars",
	path: "/circulars",
	getParentRoute: () => SiteRoute
});
var SiteChairmanMessageRoute = Route$33.update({
	id: "/chairman-message",
	path: "/chairman-message",
	getParentRoute: () => SiteRoute
});
var SiteCareersRoute = Route$32.update({
	id: "/careers",
	path: "/careers",
	getParentRoute: () => SiteRoute
});
var SiteCampusLifeRoute = Route$31.update({
	id: "/campus-life",
	path: "/campus-life",
	getParentRoute: () => SiteRoute
});
var SiteAlumniRoute = Route$30.update({
	id: "/alumni",
	path: "/alumni",
	getParentRoute: () => SiteRoute
});
var SiteAdmissionsRoute = Route$29.update({
	id: "/admissions",
	path: "/admissions",
	getParentRoute: () => SiteRoute
});
var SiteAchievementsRoute = Route$28.update({
	id: "/achievements",
	path: "/achievements",
	getParentRoute: () => SiteRoute
});
var SiteAcademicsRoute = Route$27.update({
	id: "/academics",
	path: "/academics",
	getParentRoute: () => SiteRoute
});
var SiteAboutRoute = Route$26.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => SiteRoute
});
var AuthVerifyOtpRoute = Route$25.update({
	id: "/verify-otp",
	path: "/verify-otp",
	getParentRoute: () => AuthRoute
});
var AuthResetPasswordRoute = Route$24.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => AuthRoute
});
var AuthLoginRoute = Route$23.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => AuthRoute
});
var AuthForgotPasswordRoute = Route$22.update({
	id: "/forgot-password",
	path: "/forgot-password",
	getParentRoute: () => AuthRoute
});
var AppTeachersRoute = Route$21.update({
	id: "/teachers",
	path: "/teachers",
	getParentRoute: () => AppRoute
});
var AppStudentsRoute = Route$20.update({
	id: "/students",
	path: "/students",
	getParentRoute: () => AppRoute
});
var AppReportsRoute = Route$19.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => AppRoute
});
var AppPtmRoute = Route$18.update({
	id: "/ptm",
	path: "/ptm",
	getParentRoute: () => AppRoute
});
var AppParentsRoute = Route$17.update({
	id: "/parents",
	path: "/parents",
	getParentRoute: () => AppRoute
});
var AppMasterRoute = Route$16.update({
	id: "/master",
	path: "/master",
	getParentRoute: () => AppRoute
});
var AppFeesRoute = Route$15.update({
	id: "/fees",
	path: "/fees",
	getParentRoute: () => AppRoute
});
var AppEmployeesRoute = Route$14.update({
	id: "/employees",
	path: "/employees",
	getParentRoute: () => AppRoute
});
var AppAttendanceRoute = Route$13.update({
	id: "/attendance",
	path: "/attendance",
	getParentRoute: () => AppRoute
});
var AppAllocationsRoute = Route$12.update({
	id: "/allocations",
	path: "/allocations",
	getParentRoute: () => AppRoute
});
var AppDashboardIndexRoute = Route$11.update({
	id: "/dashboard/",
	path: "/dashboard/",
	getParentRoute: () => AppRoute
});
var SitePoliciesPolicyRoute = Route$79.update({
	id: "/$policy",
	path: "/$policy",
	getParentRoute: () => SitePoliciesRoute
});
var SiteAdmissionsProcessRoute = Route$10.update({
	id: "/process",
	path: "/process",
	getParentRoute: () => SiteAdmissionsRoute
});
var SiteAdmissionsFeeStructureRoute = Route$9.update({
	id: "/fee-structure",
	path: "/fee-structure",
	getParentRoute: () => SiteAdmissionsRoute
});
var SiteAdmissionsFaqRoute = Route$8.update({
	id: "/faq",
	path: "/faq",
	getParentRoute: () => SiteAdmissionsRoute
});
var SiteAdmissionsEligibilityRoute = Route$7.update({
	id: "/eligibility",
	path: "/eligibility",
	getParentRoute: () => SiteAdmissionsRoute
});
var SiteAdmissionsApplyRoute = Route$6.update({
	id: "/apply",
	path: "/apply",
	getParentRoute: () => SiteAdmissionsRoute
});
var SiteAcademicsStageRoute = Route$78.update({
	id: "/$stage",
	path: "/$stage",
	getParentRoute: () => SiteAcademicsRoute
});
var AppTeachersNewRoute = Route$5.update({
	id: "/new",
	path: "/new",
	getParentRoute: () => AppTeachersRoute
});
var AppTeachersIdRoute = Route$77.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => AppTeachersRoute
});
var AppStudentsNewRoute = Route$4.update({
	id: "/new",
	path: "/new",
	getParentRoute: () => AppStudentsRoute
});
var AppStudentsIdRoute = Route$76.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => AppStudentsRoute
});
var AppParentsIdRoute = Route$75.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => AppParentsRoute
});
var AppModuleSlugRoute = Route$74.update({
	id: "/module/$slug",
	path: "/module/$slug",
	getParentRoute: () => AppRoute
});
var AppMasterCategoryRoute = Route$73.update({
	id: "/$category",
	path: "/$category",
	getParentRoute: () => AppMasterRoute
});
var AppEmployeesNewRoute = Route$3.update({
	id: "/new",
	path: "/new",
	getParentRoute: () => AppEmployeesRoute
});
var AppDashboardRoleRoute = Route$71.update({
	id: "/dashboard/$role",
	path: "/dashboard/$role",
	getParentRoute: () => AppRoute
});
var AppAllocationsTimetableRoute = Route$2.update({
	id: "/timetable",
	path: "/timetable",
	getParentRoute: () => AppAllocationsRoute
});
var AppAllocationsTimetableTeachersRoute = Route$1.update({
	id: "/teachers",
	path: "/teachers",
	getParentRoute: () => AppAllocationsTimetableRoute
});
var AppAllocationsTimetableClassesRoute = Route.update({
	id: "/classes",
	path: "/classes",
	getParentRoute: () => AppAllocationsTimetableRoute
});
var AppFeesStudentIdAdmissionRoute = Route$72.update({
	id: "/student/$id/admission",
	path: "/student/$id/admission",
	getParentRoute: () => AppFeesRoute
});
var AppAllocationsTimetableRouteChildren = {
	AppAllocationsTimetableClassesRoute,
	AppAllocationsTimetableTeachersRoute
};
var AppAllocationsRouteChildren = { AppAllocationsTimetableRoute: AppAllocationsTimetableRoute._addFileChildren(AppAllocationsTimetableRouteChildren) };
var AppAllocationsRouteWithChildren = AppAllocationsRoute._addFileChildren(AppAllocationsRouteChildren);
var AppEmployeesRouteChildren = { AppEmployeesNewRoute };
var AppEmployeesRouteWithChildren = AppEmployeesRoute._addFileChildren(AppEmployeesRouteChildren);
var AppFeesRouteChildren = { AppFeesStudentIdAdmissionRoute };
var AppFeesRouteWithChildren = AppFeesRoute._addFileChildren(AppFeesRouteChildren);
var AppMasterRouteChildren = { AppMasterCategoryRoute };
var AppMasterRouteWithChildren = AppMasterRoute._addFileChildren(AppMasterRouteChildren);
var AppParentsRouteChildren = { AppParentsIdRoute };
var AppParentsRouteWithChildren = AppParentsRoute._addFileChildren(AppParentsRouteChildren);
var AppStudentsRouteChildren = {
	AppStudentsIdRoute,
	AppStudentsNewRoute
};
var AppStudentsRouteWithChildren = AppStudentsRoute._addFileChildren(AppStudentsRouteChildren);
var AppTeachersRouteChildren = {
	AppTeachersIdRoute,
	AppTeachersNewRoute
};
var AppRouteChildren = {
	AppAllocationsRoute: AppAllocationsRouteWithChildren,
	AppAttendanceRoute,
	AppEmployeesRoute: AppEmployeesRouteWithChildren,
	AppFeesRoute: AppFeesRouteWithChildren,
	AppMasterRoute: AppMasterRouteWithChildren,
	AppParentsRoute: AppParentsRouteWithChildren,
	AppPtmRoute,
	AppReportsRoute,
	AppStudentsRoute: AppStudentsRouteWithChildren,
	AppTeachersRoute: AppTeachersRoute._addFileChildren(AppTeachersRouteChildren),
	AppDashboardRoleRoute,
	AppModuleSlugRoute,
	AppDashboardIndexRoute
};
var AppRouteWithChildren = AppRoute._addFileChildren(AppRouteChildren);
var AuthRouteChildren = {
	AuthForgotPasswordRoute,
	AuthLoginRoute,
	AuthResetPasswordRoute,
	AuthVerifyOtpRoute
};
var AuthRouteWithChildren = AuthRoute._addFileChildren(AuthRouteChildren);
var SiteAcademicsRouteChildren = { SiteAcademicsStageRoute };
var SiteAcademicsRouteWithChildren = SiteAcademicsRoute._addFileChildren(SiteAcademicsRouteChildren);
var SiteAdmissionsRouteChildren = {
	SiteAdmissionsApplyRoute,
	SiteAdmissionsEligibilityRoute,
	SiteAdmissionsFaqRoute,
	SiteAdmissionsFeeStructureRoute,
	SiteAdmissionsProcessRoute
};
var SiteAdmissionsRouteWithChildren = SiteAdmissionsRoute._addFileChildren(SiteAdmissionsRouteChildren);
var SitePoliciesRouteChildren = { SitePoliciesPolicyRoute };
var SiteRouteChildren = {
	SiteAboutRoute,
	SiteAcademicsRoute: SiteAcademicsRouteWithChildren,
	SiteAchievementsRoute,
	SiteAdmissionsRoute: SiteAdmissionsRouteWithChildren,
	SiteAlumniRoute,
	SiteCampusLifeRoute,
	SiteCareersRoute,
	SiteChairmanMessageRoute,
	SiteCircularsRoute,
	SiteClubsRoute,
	SiteContactRoute,
	SiteCorrespondentMessageRoute,
	SiteCreativeArtsRoute,
	SiteDownloadsRoute,
	SiteEventsRoute,
	SiteFacilitiesRoute,
	SiteFounderMessageRoute,
	SiteGalleryRoute,
	SiteHealthCounsellingRoute,
	SiteHistoryRoute,
	SiteHostelRoute,
	SiteHousesRoute,
	SiteInfrastructureRoute,
	SiteLabsRoute,
	SiteLeadershipRoute,
	SiteLibraryRoute,
	SiteMandatoryDisclosureRoute,
	SiteNewsRoute,
	SitePoliciesRoute: SitePoliciesRoute._addFileChildren(SitePoliciesRouteChildren),
	SitePrincipalMessageRoute,
	SitePrivacyRoute,
	SitePublicDisclosureRoute,
	SiteSportsRoute,
	SiteStudentSafetyRoute,
	SiteTermsRoute,
	SiteToppersRoute,
	SiteTransportRoute,
	SiteVideoGalleryRoute,
	SiteVirtualTourRoute,
	SiteVisionMissionRoute,
	SiteIndexRoute
};
var rootRouteChildren = {
	AppRoute: AppRouteWithChildren,
	AuthRoute: AuthRouteWithChildren,
	SiteRoute: SiteRoute._addFileChildren(SiteRouteChildren)
};
var routeTree = Route$70._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
