import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as SimplePage } from "./_ssr/simple-page-D2vnCr3x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.academics._stage-M-t-xsHM.js
var import_jsx_runtime = require_jsx_runtime();
var SplitNotFoundComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimplePage, {
	title: "Page not found",
	breadcrumbs: [{
		label: "Home",
		to: "/"
	}, {
		label: "Academics",
		to: "/academics"
	}],
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The page you are looking for does not exist." })
});
//#endregion
export { SplitNotFoundComponent as notFoundComponent };
