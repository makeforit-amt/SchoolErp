import { M as notFound, m as createFileRoute, p as lazyRouteComponent } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as studentRepo } from "./_ssr/erp-store-BnHeydjc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.fees.student._id.admission-Bl_8Kty1.js
var $$splitComponentImporter = () => import("./_app.fees.student._id.admission-I8EJ-5U_.mjs");
var Route = createFileRoute("/_app/fees/student/$id/admission")({
	head: ({ params }) => ({ meta: [{ title: `Collect Fee ${params.id} — AVT NOVA` }, {
		name: "robots",
		content: "noindex"
	}] }),
	loader: ({ params }) => {
		if (!studentRepo.find(params.id)) throw notFound();
		return { studentId: params.id };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
