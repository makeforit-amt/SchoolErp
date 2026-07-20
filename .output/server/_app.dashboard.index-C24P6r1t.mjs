import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { Dt as ArrowRight, U as IndianRupee, _ as ShieldAlert, a as Wallet, d as TrendingUp, l as UserCheck, o as Users, ot as CircleAlert, p as Target, tt as ClipboardList, wt as BadgeCheck, yt as Building2 } from "./_libs/lucide-react.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as students, n as dashboardStats, r as feeInvoices } from "./_ssr/mock-data-eQ14ph9b.mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.dashboard.index-C24P6r1t.js
var import_jsx_runtime = require_jsx_runtime();
function fmtInr(n) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0
	}).format(n);
}
var toneMap = {
	primary: "bg-primary/10 text-primary",
	success: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
	warning: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
	danger: "bg-destructive/15 text-destructive"
};
function StatCard({ label, value, hint, icon: Icon, tone = "primary", to }) {
	const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "flex items-start justify-between p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-2xl font-semibold tracking-tight",
					children: value
				}),
				hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: hint
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `shrink-0 rounded-md p-2 ${toneMap[tone]}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
		})]
	});
	return to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: "block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "transition-colors hover:border-primary/40",
			children: body
		})
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: body });
}
var approvals = [
	{
		id: "APR-2041",
		type: "Fee Concession",
		student: "Aarav Sharma · Grade VIII-A",
		reason: "Sibling concession request",
		amount: "-₹6,000",
		priority: "High",
		pendingFor: "3h"
	},
	{
		id: "APR-2042",
		type: "TC Approval",
		student: "Diya Menon · Grade V-B",
		reason: "Relocation to Bengaluru",
		amount: "—",
		priority: "Medium",
		pendingFor: "6h"
	},
	{
		id: "APR-2043",
		type: "Purchase Request",
		student: "Science Lab · ₹42,300",
		reason: "Chemistry consumables reorder",
		amount: "₹42,300",
		priority: "Medium",
		pendingFor: "1d"
	},
	{
		id: "APR-2044",
		type: "Fee Refund",
		student: "Kiara Iyer · Grade II-A",
		reason: "Transport route unavailable",
		amount: "-₹2,800",
		priority: "Low",
		pendingFor: "2d"
	}
];
var risks = [
	{
		label: "Attendance below 75%",
		value: "18 students",
		tone: "warning"
	},
	{
		label: "Consecutive absence (5+ days)",
		value: "4 students",
		tone: "danger"
	},
	{
		label: "Fee overdue > 90 days",
		value: "11 students",
		tone: "danger"
	},
	{
		label: "Cash tally mismatch",
		value: "Tallied",
		tone: "success"
	},
	{
		label: "Library overdue > 14 days",
		value: "23 books",
		tone: "warning"
	},
	{
		label: "Vehicle maintenance overdue",
		value: "1 bus",
		tone: "warning"
	}
];
var cashAbstract = [
	{
		label: "Opening cash",
		value: 42500
	},
	{
		label: "Fee collection (cash)",
		value: 68400
	},
	{
		label: "Other cash receipts",
		value: 4200
	},
	{
		label: "Cash expenses",
		value: -12800
	},
	{
		label: "Refunds",
		value: -2800
	},
	{
		label: "Bank deposit",
		value: -45e3
	}
];
function DashboardPage() {
	const stats = dashboardStats();
	const recent = students.slice(0, 6);
	const overdue = feeInvoices.filter((i) => i.status === "Overdue").slice(0, 6);
	const closing = cashAbstract.reduce((s, r) => s + r.value, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Management Command Center",
			description: "Live snapshot of students, attendance, fees, admissions and management attention."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Total Students",
					value: String(stats.total),
					hint: `${stats.active} active`,
					icon: Users,
					to: "/students"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Attendance Today",
					value: "92.4%",
					hint: "Across all sections",
					icon: UserCheck,
					tone: "success",
					to: "/attendance"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Fees Collected",
					value: fmtInr(stats.collected),
					hint: `${stats.invoices} invoices`,
					icon: IndianRupee,
					tone: "success",
					to: "/fees"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Outstanding",
					value: fmtInr(stats.outstanding),
					hint: "Across all terms",
					icon: CircleAlert,
					tone: "danger",
					to: "/fees"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Active Staff",
					value: "128",
					hint: "118 present today",
					icon: Building2
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Admission Pipeline",
					value: "74",
					hint: "27 new leads this week",
					icon: Target,
					tone: "primary"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Academic Score (Avg)",
					value: "72%",
					hint: "Pass rate 96%",
					icon: TrendingUp,
					tone: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Attention Needed",
					value: "9",
					hint: "Approvals waiting",
					icon: BadgeCheck,
					tone: "warning"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						className: "flex items-center gap-2 text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-4 w-4 text-primary" }), " Management attention"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "secondary",
						children: [approvals.length, " pending"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y",
						children: approvals.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 px-5 py-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-semibold",
													children: a.type
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] text-muted-foreground",
													children: ["#", a.id]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: a.priority === "High" ? "destructive" : "outline",
													className: "h-5 px-1.5 text-[10px]",
													children: a.priority
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-0.5 truncate text-sm text-foreground/80",
											children: a.student
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "truncate text-xs text-muted-foreground",
											children: a.reason
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-semibold",
										children: a.amount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-muted-foreground",
										children: [a.pendingFor, " pending"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-span-2 flex gap-2 sm:col-span-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										className: "h-7 text-xs",
										children: "Reject"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										className: "h-7 text-xs",
										children: "Approve"
									})]
								})
							]
						}, a.id))
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
				className: "flex items-center gap-2 text-base",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-4 w-4 text-primary" }), " Daily cash abstract"]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "divide-y",
				children: [cashAbstract.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between py-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground/80",
						children: r.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: r.value < 0 ? "text-destructive" : "text-foreground",
						children: fmtInr(r.value)
					})]
				}, r.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pt-3 text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expected closing" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtInr(closing) })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: "secondary",
				className: "mt-4",
				children: "Status: Tallied"
			})] })] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-4 w-4 text-primary" }), "Recent admissions"]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y",
					children: recent.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: s.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: [
									"Adm #",
									s.admissionNo,
									" · Class ",
									s.className,
									"-",
									s.section
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "secondary",
							children: s.admissionDate
						})]
					}, s.id))
				}) })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Overdue fees"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y",
				children: overdue.map((inv) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: students.find((s) => s.id === inv.studentId).name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: [
									inv.term,
									" · Due ",
									inv.dueDate
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold text-destructive",
							children: fmtInr(inv.amount - inv.paid)
						})]
					}, inv.id);
				})
			}) })] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
				className: "flex items-center gap-2 text-base",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 text-amber-600" }), "Risk & exception center"]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
				children: risks.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between rounded-md border p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-foreground/80",
						children: r.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `rounded-full px-2 py-0.5 text-xs font-semibold ${toneMap[r.tone]}`,
						children: r.value
					})]
				}, r.label))
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				{
					label: "Students",
					to: "/students",
					icon: Users
				},
				{
					label: "Attendance",
					to: "/attendance",
					icon: UserCheck
				},
				{
					label: "Fees",
					to: "/fees",
					icon: IndianRupee
				},
				{
					label: "Approvals",
					to: "/dashboard",
					icon: ClipboardList
				}
			].map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: q.to,
				className: "group flex items-center justify-between rounded-lg border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-md bg-primary/10 p-2 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(q.icon, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold",
						children: q.label
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" })]
			}, q.to))
		})
	] });
}
//#endregion
export { DashboardPage as component };
