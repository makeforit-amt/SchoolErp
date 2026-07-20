import { M as notFound, m as createFileRoute, p as lazyRouteComponent } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as students, r as feeInvoices } from "./_ssr/mock-data-eQ14ph9b.mjs";
import { i as parentsForStudent } from "./_ssr/erp-data-P2hiR_mN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.students._id-C4-JXmXd.js
var $$splitComponentImporter = () => import("./_app.students._id-Ci7LS0PL.mjs");
var $$splitNotFoundComponentImporter = () => import("./_app.students._id-DtRe9bsJ.mjs");
var Route = createFileRoute("/_app/students/$id")({
	head: ({ params }) => ({ meta: [{ title: `Student ${params.id} — AVT NOVA` }, {
		name: "robots",
		content: "noindex"
	}] }),
	loader: ({ params }) => {
		const student = students.find((s) => s.id === params.id);
		if (!student) throw notFound();
		return {
			student,
			invoices: feeInvoices.filter((f) => f.studentId === student.id),
			guardians: parentsForStudent(student.id)
		};
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
