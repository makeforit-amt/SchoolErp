import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { s as leadership } from "./_ssr/website-AcVUrjD-.mjs";
import { t as SimplePage } from "./_ssr/simple-page-D2vnCr3x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.chairman-message-BHzWDk55.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = () => {
	const p = leadership.find((l) => l.role === "Chairperson");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SimplePage, {
		title: "Chairman's Message",
		subtitle: p.name,
		image: p.image,
		breadcrumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "About",
				to: "/about"
			},
			{ label: "Chairman" }
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.message }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Under our stewardship, Vidyalaya continues to invest in what matters most — teachers, facilities and a school culture that celebrates every child." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [
				"— ",
				p.name,
				", Chairperson"
			] }) })
		]
	});
};
//#endregion
export { SplitComponent as component };
