import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { s as leadership } from "./_ssr/website-AcVUrjD-.mjs";
import { t as SimplePage } from "./_ssr/simple-page-D2vnCr3x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.correspondent-message-BNYajWBb.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = () => {
	const p = leadership.find((l) => l.role === "Correspondent");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SimplePage, {
		title: "Correspondent's Message",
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
			{ label: "Correspondent" }
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.message }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Our commitment is unwavering — a safe, secure and stimulating environment where every child can grow into the best version of themselves." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [
				"— ",
				p.name,
				", Correspondent"
			] }) })
		]
	});
};
//#endregion
export { SplitComponent as component };
