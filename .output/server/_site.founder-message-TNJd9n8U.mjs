import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { s as leadership } from "./_ssr/website-AcVUrjD-.mjs";
import { t as SimplePage } from "./_ssr/simple-page-D2vnCr3x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site.founder-message-TNJd9n8U.js
var import_jsx_runtime = require_jsx_runtime();
var roleToSlug = {
	founder: "Founder",
	chairman: "Chairperson",
	correspondent: "Correspondent",
	principal: "Principal"
};
function buildMessagePage(slug, title) {
	const person = leadership.find((l) => l.role === roleToSlug[slug]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SimplePage, {
		title,
		subtitle: person?.name,
		breadcrumbs: [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "About",
				to: "/about"
			},
			{ label: title }
		],
		image: person?.image,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: person?.message }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Every day at Vidyalaya, we recommit ourselves to this vision. We believe education is not the transfer of information but the awakening of minds — and it is a responsibility we take seriously." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We invite you to visit our campus, meet our faculty and experience the warmth of our community. There is no better way to know Vidyalaya than to walk our halls." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [
				"— ",
				person?.name,
				", ",
				person?.role
			] }) })
		]
	});
}
var SplitComponent = () => buildMessagePage("founder", "Founder's Message");
//#endregion
export { SplitComponent as component };
