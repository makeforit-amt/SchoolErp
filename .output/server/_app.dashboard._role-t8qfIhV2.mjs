import { M as notFound, m as createFileRoute, p as lazyRouteComponent } from "./_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.dashboard._role-t8qfIhV2.js
var $$splitComponentImporter = () => import("./_app.dashboard._role-Cw2GWDU7.mjs");
var Route = createFileRoute("/_app/dashboard/$role")({
	head: ({ params }) => ({ meta: [{ title: `${labelFor(params.role)} Dashboard — AVT NOVA` }, {
		name: "robots",
		content: "noindex"
	}] }),
	loader: ({ params }) => {
		if (!VALID_ROLES.includes(params.role)) throw notFound();
		return { role: params.role };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var VALID_ROLES = [
	"super-admin",
	"principal",
	"teacher",
	"student",
	"parent",
	"accountant",
	"admission"
];
function labelFor(role) {
	return {
		"super-admin": "Super Admin",
		principal: "Principal",
		teacher: "Teacher",
		student: "Student",
		parent: "Parent",
		accountant: "Accounts",
		admission: "Admission CRM"
	}[role];
}
//#endregion
export { Route as t };
