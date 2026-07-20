import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { s as leadership } from "./_ssr/website-AcVUrjD-.mjs";
import { t as SimplePage } from "./_ssr/simple-page-D2vnCr3x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.principal-message-BQIO7HvP.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = () => {
	const p = leadership.find((l) => l.role === "Principal");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SimplePage, {
		title: "Principal's Message",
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
			{ label: "Principal" }
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.message }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Walk into any Vidyalaya classroom and you'll hear questions, laughter and the hum of learning. That energy — curious, kind and rigorous — is the heart of our school." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [
				"— ",
				p.name,
				", Principal"
			] }) })
		]
	});
};
//#endregion
export { SplitComponent as component };
