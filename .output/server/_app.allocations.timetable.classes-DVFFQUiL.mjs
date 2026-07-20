import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { Ot as ArrowLeft } from "./_libs/lucide-react.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { i as masterOptions, o as teacherRepo, t as allocationRepo } from "./_ssr/erp-store-BnHeydjc.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-Dg1urBTx.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.allocations.timetable.classes-DVFFQUiL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var curriculum = {
	Mathematics: 6,
	"English Language": 5,
	Science: 5,
	Physics: 4,
	Chemistry: 4,
	Biology: 4,
	Hindi: 4,
	"Social Studies": 4,
	"Computer Science": 3,
	"Physical Education": 2
};
function ClassTimetableView() {
	const [cls, setCls] = (0, import_react.useState)("VI");
	const [sec, setSec] = (0, import_react.useState)("A");
	const allocations = allocationRepo.useAll();
	const teachers = teacherRepo.useAll();
	const rows = (0, import_react.useMemo)(() => {
		return Object.entries(curriculum).map(([subject, required]) => {
			const matching = allocations.filter((a) => a.className === cls && a.section === sec && a.subject.includes(subject.split(" ")[0]));
			const allocated = matching.reduce((s, a) => s + a.periodsPerWeek, 0);
			const teacher = matching[0] ? teachers.find((t) => t.id === matching[0].teacherId) : void 0;
			const remaining = required - allocated;
			const status = allocated === 0 ? "Incomplete" : remaining > 0 ? "Incomplete" : remaining < 0 ? "Conflict" : "Complete";
			return {
				subject,
				required,
				allocated,
				remaining,
				teacher: teacher?.name ?? "—",
				status
			};
		});
	}, [
		allocations,
		teachers,
		cls,
		sec
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "ghost",
			size: "sm",
			className: "mb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/allocations",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Allocation Center"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Class-Centric Timetable",
			description: "Curriculum coverage per class-section, live from teacher allocations."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex flex-wrap items-center gap-3 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-1 text-xs text-muted-foreground",
					children: "Class"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: cls,
					onValueChange: setCls,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "w-32",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.classes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: c,
						children: c
					}, c)) })]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-1 text-xs text-muted-foreground",
					children: "Section"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: sec,
					onValueChange: setSec,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "w-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: s,
						children: s
					}, s)) })]
				})] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "text-base",
			children: [
				cls,
				"-",
				sec,
				" · Curriculum Coverage"
			]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Subject" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Required" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Allocated" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Remaining" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Teacher" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "font-medium",
				children: r.subject
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.required }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.allocated }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: r.remaining < 0 ? "font-semibold text-destructive" : "",
				children: r.remaining
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.teacher }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: r.status === "Complete" ? "default" : r.status === "Conflict" ? "destructive" : "secondary",
				children: r.status
			}) })
		] }, r.subject)) })] }) })] })
	] });
}
//#endregion
export { ClassTimetableView as component };
