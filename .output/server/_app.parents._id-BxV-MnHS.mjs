import { M as notFound, m as createFileRoute, p as lazyRouteComponent } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as students } from "./_ssr/mock-data-eQ14ph9b.mjs";
import { r as parents } from "./_ssr/erp-data-P2hiR_mN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.parents._id-BxV-MnHS.js
var $$splitComponentImporter = () => import("./_app.parents._id-9AwVcpMm.mjs");
var $$splitNotFoundComponentImporter = () => import("./_app.parents._id-Dq0HibfM.mjs");
var Route = createFileRoute("/_app/parents/$id")({
	loader: ({ params }) => {
		const parent = parents.find((p) => p.id === params.id);
		if (!parent) throw notFound();
		return {
			parent,
			children: students.filter((s) => parent.childrenIds.includes(s.id))
		};
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
