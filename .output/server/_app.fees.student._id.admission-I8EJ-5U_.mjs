import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { M as Mail, O as MessageSquare, Ot as ArrowLeft, S as Printer, x as Receipt } from "./_libs/lucide-react.mjs";
import { _ as useNavigate, g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { a as studentRepo, r as feeRepo } from "./_ssr/erp-store-BnHeydjc.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-Dg1urBTx.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { t as Route } from "./_app.fees.student._id.admission-Bl_8Kty1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.fees.student._id.admission-I8EJ-5U_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var defaultItems = [
	{
		key: "admission",
		label: "Admission Fee",
		amount: 15e3,
		enabled: true
	},
	{
		key: "tuition",
		label: "Tuition Fee (Term 1)",
		amount: 25e3,
		enabled: true
	},
	{
		key: "books",
		label: "Book Fee",
		amount: 3500,
		enabled: true
	},
	{
		key: "uniform",
		label: "Uniform Fee",
		amount: 2500,
		enabled: false
	},
	{
		key: "transport",
		label: "Transport Fee",
		amount: 6e3,
		enabled: false
	},
	{
		key: "hostel",
		label: "Hostel Fee",
		amount: 18e3,
		enabled: false
	},
	{
		key: "lab",
		label: "Lab Fee",
		amount: 1500,
		enabled: false
	},
	{
		key: "exam",
		label: "Exam Fee",
		amount: 1200,
		enabled: false
	}
];
function fmtInr(n) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0
	}).format(n);
}
function StudentFeePage() {
	const { studentId } = Route.useLoaderData();
	const navigate = useNavigate();
	const student = studentRepo.useAll().find((s) => s.id === studentId);
	const invoices = feeRepo.useByStudent(studentId);
	const receipts = feeRepo.useReceiptsByStudent(studentId);
	const [items, setItems] = (0, import_react.useState)(defaultItems);
	const [scholarship, setScholarship] = (0, import_react.useState)(0);
	const [concession, setConcession] = (0, import_react.useState)(0);
	const [fine, setFine] = (0, import_react.useState)(0);
	const [mode, setMode] = (0, import_react.useState)("UPI");
	const [reference, setReference] = (0, import_react.useState)("");
	const [amountPaid, setAmountPaid] = (0, import_react.useState)("");
	const [processing, setProcessing] = (0, import_react.useState)(false);
	const subtotal = (0, import_react.useMemo)(() => items.filter((i) => i.enabled).reduce((s, i) => s + i.amount, 0), [items]);
	const grandTotal = Math.max(0, subtotal - scholarship - concession + fine);
	const pay = amountPaid === "" ? grandTotal : Number(amountPaid);
	function toggle(key) {
		setItems((prev) => prev.map((i) => i.key === key ? {
			...i,
			enabled: !i.enabled
		} : i));
	}
	function updateAmt(key, amt) {
		setItems((prev) => prev.map((i) => i.key === key ? {
			...i,
			amount: amt
		} : i));
	}
	async function collect(kind) {
		if (pay <= 0) {
			toast.error("Enter an amount to collect");
			return;
		}
		if (kind === "Full" && pay < grandTotal) {
			toast.error("Full payment must cover grand total");
			return;
		}
		setProcessing(true);
		try {
			const admInv = invoices.find((i) => i.term === "Admission Fee") ?? invoices[0];
			const r = feeRepo.collect({
				studentId,
				invoiceId: admInv?.id,
				term: items.filter((i) => i.enabled).map((i) => i.label).join(" + "),
				amount: pay,
				mode,
				reference
			});
			toast.success(`Receipt ${r.id} · ${fmtInr(pay)} collected via ${mode}`);
			setAmountPaid("");
		} finally {
			setProcessing(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "ghost",
				size: "sm",
				className: "mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/students/$id",
					params: { id: studentId },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Student Profile"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Admission Fee Collection",
				description: "Complete the fee flow — student, structure, payment, receipt."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-[1fr_360px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base",
							children: "Student Context"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "grid gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 sm:col-span-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-lg font-bold text-primary",
											children: student.name.split(" ").map((p) => p[0]).slice(0, 2).join("")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-semibold",
											children: student.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground",
											children: [
												student.admissionNo,
												" · Roll ",
												student.rollNo,
												" · ",
												student.className,
												"-",
												student.section
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											className: "ml-auto",
											variant: student.feeStatus === "Paid" ? "default" : student.feeStatus === "Partial" ? "secondary" : "destructive",
											children: student.feeStatus
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "Guardian"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-medium",
									children: student.guardianName
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "Mobile"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono",
									children: student.phone
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "Admission Date"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: student.admissionDate })] })
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base",
							children: "Fee Structure"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y",
							children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										className: "h-4 w-4",
										checked: it.enabled,
										onChange: () => toggle(it.key)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-1 text-sm",
										children: it.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										className: "w-32 text-right font-mono",
										type: "number",
										value: it.amount,
										onChange: (e) => updateAmt(it.key, Number(e.target.value) || 0),
										disabled: !it.enabled
									})
								]
							}, it.key))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Scholarship"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: scholarship,
									onChange: (e) => setScholarship(Number(e.target.value) || 0)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Concession"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: concession,
									onChange: (e) => setConcession(Number(e.target.value) || 0)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Fine"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: fine,
									onChange: (e) => setFine(Number(e.target.value) || 0)
								})] })
							]
						})] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base",
							children: "Payment"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "grid gap-4 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Payment Mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: mode,
									onValueChange: (v) => setMode(v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
										"Cash",
										"UPI",
										"Card",
										"Net Banking",
										"Cheque",
										"Gateway"
									].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: m,
										children: m
									}, m)) })]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Reference / Txn #"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: reference,
									onChange: (e) => setReference(e.target.value),
									placeholder: "UTR / Cheque # / Auth code"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Amount to Collect"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: amountPaid,
									onChange: (e) => setAmountPaid(e.target.value === "" ? "" : Number(e.target.value)),
									placeholder: String(grandTotal)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-3 flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											onClick: () => collect("Full"),
											disabled: processing,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "mr-1 h-4 w-4" }),
												" ",
												processing ? "Processing…" : "Collect Full"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											onClick: () => collect("Partial"),
											disabled: processing,
											children: "Collect Partial"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											onClick: () => window.print(),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-1 h-4 w-4" }), " Print Receipt"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											onClick: () => toast.success("Receipt emailed"),
											children: [
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "mr-1 h-4 w-4" }),
												" Email"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											onClick: () => toast.success("Receipt sent on WhatsApp"),
											children: [
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "mr-1 h-4 w-4" }),
												" WhatsApp"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											onClick: () => navigate({
												to: "/students/$id",
												params: { id: studentId }
											}),
											children: "Skip → Profile"
										})
									]
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base",
							children: "Receipts"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: receipts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "No collections yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y text-sm",
							children: receipts.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-medium",
									children: r.term
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-muted-foreground",
									children: [
										r.id,
										" · ",
										new Date(r.at).toLocaleString(),
										" · ",
										r.mode
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono",
									children: fmtInr(r.amount)
								})]
							}, r.id))
						}) })] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "h-fit sticky top-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Summary"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono",
									children: fmtInr(subtotal)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Scholarship" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["-", fmtInr(scholarship)] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Concession" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["-", fmtInr(concession)] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fine" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["+", fmtInr(fine)] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "my-2 border-t pt-2 flex justify-between text-base font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Grand Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono",
									children: fmtInr(grandTotal)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Collecting Now" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono",
									children: fmtInr(pay)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Balance After" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono",
									children: fmtInr(Math.max(0, grandTotal - pay))
								})]
							})
						]
					})]
				})]
			})
		]
	});
}
//#endregion
export { StudentFeePage as component };
