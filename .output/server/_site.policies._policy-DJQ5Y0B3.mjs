import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as SimplePage } from "./_ssr/simple-page-D2vnCr3x.mjs";
import { t as Route } from "./_site.policies._policy-CkGyNXlA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.policies._policy-DJQ5Y0B3.js
var import_jsx_runtime = require_jsx_runtime();
function Comp() {
	const { policy } = Route.useParams();
	const title = policy.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") + " Policy";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimplePage, {
		title,
		breadcrumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "Policies",
				to: "/policies"
			},
			{ label: title }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			"Our ",
			title.toLowerCase(),
			" outlines the principles and practices that guide this area of school life. The full document is available on request from the school office."
		] })
	});
}
//#endregion
export { Comp as component };
