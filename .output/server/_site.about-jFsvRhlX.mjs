import { t as DEFAULT_TENANT } from "./_ssr/tenants-W3C3hIfZ.mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as SimplePage } from "./_ssr/simple-page-D2vnCr3x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.about-jFsvRhlX.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SimplePage, {
	title: "About Our School",
	subtitle: "Four decades of academic excellence, character and community.",
	breadcrumbs: [{
		label: "Home",
		to: "/"
	}, { label: "About" }],
	image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=80",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			DEFAULT_TENANT.name,
			" is a CBSE-affiliated K-12 school located in ",
			DEFAULT_TENANT.address.city,
			", ",
			DEFAULT_TENANT.address.state,
			". Established over four decades ago, we have grown into a vibrant community of learners, educators and parents committed to holistic education."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Our purpose" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We prepare young people for a rapidly changing world by grounding them in strong values, rigorous academics and a spirit of inquiry. Every classroom is designed to encourage questions, collaboration and the courage to try." }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "What sets us apart" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Small mentor groups — every student is known personally." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Curriculum enriched with STEM, arts, sports and service learning." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Modern infrastructure including labs, library, sports and creative arts facilities." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
				"A dedicated faculty of over ",
				DEFAULT_TENANT.stats.faculty,
				" educators."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Strong parent partnership through regular communication and PTA involvement." })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Our community" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			"Over ",
			DEFAULT_TENANT.stats.alumni.toLocaleString(),
			"+ alumni in universities and careers across India and the world — from medicine and engineering to the arts, entrepreneurship and public service."
		] })
	]
});
//#endregion
export { SplitComponent as component };
