import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as SimplePage } from "./_ssr/simple-page-D2vnCr3x.mjs";
import { t as Route } from "./_site.academics._stage-BpkFj6p8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.academics._stage-BpweqfMK.js
var import_jsx_runtime = require_jsx_runtime();
function StagePage() {
	const { program, extra } = Route.useLoaderData();
	if (program) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SimplePage, {
		title: program.title,
		subtitle: `${program.grade} · ${program.description}`,
		breadcrumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "Academics",
				to: "/academics"
			},
			{ label: program.title }
		],
		image: program.image,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Overview" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"The ",
				program.title,
				" program at Vidyalaya is designed for students in ",
				program.grade,
				". ",
				program.description
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Curriculum highlights" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Structured, inquiry-based lessons across core subjects" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Small class sizes with individual attention" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Integrated sports, arts and life-skills program" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Regular assessment with meaningful feedback to families" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Digital learning tools embedded thoughtfully in every classroom" })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "A day in the life" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Students move through a balanced day of academics, physical activity, arts and time for personal reflection. Mentor time each morning helps set intentions; end-of-day reflection helps consolidate learning." })
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimplePage, {
		title: extra.title,
		subtitle: extra.description,
		breadcrumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "Academics",
				to: "/academics"
			},
			{ label: extra.title }
		],
		children: extra.body
	});
}
//#endregion
export { StagePage as component };
