import { M as notFound, m as createFileRoute, p as lazyRouteComponent } from "./_libs/@tanstack/react-router+[...].mjs";
import { o as teachers } from "./_ssr/erp-data-P2hiR_mN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.teachers._id-0UMGsBpC.js
var $$splitComponentImporter = () => import("./_app.teachers._id-Cm9Fr0U9.mjs");
var $$splitNotFoundComponentImporter = () => import("./_app.teachers._id-Dbr-76Cz.mjs");
var Route = createFileRoute("/_app/teachers/$id")({
	loader: ({ params }) => {
		const teacher = teachers.find((t) => t.id === params.id);
		if (!teacher) throw notFound();
		return { teacher };
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
