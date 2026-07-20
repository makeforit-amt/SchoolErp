import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { Dt as ArrowRight, N as LogOut, St as BookOpen, U as IndianRupee, a as Wallet, d as TrendingUp, gt as CalendarClock, l as UserCheck, o as Users, ot as CircleAlert, p as Target, tt as ClipboardList, wt as BadgeCheck, yt as Building2 } from "./_libs/lucide-react.mjs";
import { _ as useNavigate, g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as students, n as dashboardStats, r as feeInvoices } from "./_ssr/mock-data-eQ14ph9b.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { t as Route } from "./_app.dashboard._role-t8qfIhV2.mjs";
import { i as getDemoSession, t as clearDemoSession } from "./_ssr/demo-auth-BMcCABl7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.dashboard._role-Cw2GWDU7.js
var import_jsx_runtime = require_jsx_runtime();
var toneMap = {
	primary: "bg-primary/10 text-primary",
	success: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
	warning: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
	danger: "bg-destructive/15 text-destructive",
	muted: "bg-muted text-muted-foreground"
};
function RoleHeader({ title, subtitle, role }) {
	const session = typeof window !== "undefined" ? getDemoSession() : null;
	const navigate = useNavigate();
	const hour = (/* @__PURE__ */ new Date()).getHours();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-6 flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
					children: [
						hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening",
						", ",
						session?.name ?? title
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 truncate text-2xl font-bold tracking-tight sm:text-3xl",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: subtitle
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: "outline",
				className: "capitalize",
				children: role.replace("-", " ")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				size: "sm",
				onClick: () => {
					clearDemoSession();
					navigate({ to: "/login" });
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), " Sign out"]
			})]
		})]
	});
}
function KpiGrid({ tiles }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
		children: tiles.map((t) => {
			const Icon = t.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex items-start justify-between p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
							children: t.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-2xl font-semibold tracking-tight",
							children: t.value
						}),
						t.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: t.hint
						}) : null
					]
				}), Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `shrink-0 rounded-md p-2 ${toneMap[t.tone ?? "primary"]}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
				}) : null]
			}) }, t.label);
		})
	});
}
function QuickLinks({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
		className: "text-base",
		children: "Quick actions"
	}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
		className: "grid gap-2 sm:grid-cols-2",
		children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: it.to,
			className: "group flex items-start justify-between rounded-md border p-3 transition-colors hover:border-primary/40 hover:bg-accent/50",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm font-semibold",
					children: it.label
				}), it.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs text-muted-foreground",
					children: it.description
				}) : null]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" })]
		}, it.to))
	})] });
}
function fmtInr(n) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0
	}).format(n);
}
function RoleDashboard() {
	const { role } = Route.useLoaderData();
	const config = getRoleConfig(role, dashboardStats());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoleHeader, {
			title: `${config.title} Command Center`,
			subtitle: config.subtitle,
			role
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiGrid, { tiles: config.tiles }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-4 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-4 w-4 text-primary" }), config.primaryPanelTitle]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y",
					children: config.primaryRows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: r.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: r.subtitle
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: r.tone === "warn" ? "destructive" : "secondary",
							children: r.value
						})]
					}, r.id))
				}) })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLinks, { items: config.quickLinks })]
		})
	] });
}
function getRoleConfig(role, stats) {
	const overdue = feeInvoices.filter((i) => i.status === "Overdue");
	const recent = students.slice(0, 5);
	const feeRows = overdue.slice(0, 5).map((inv) => {
		const stu = students.find((s) => s.id === inv.studentId);
		return {
			id: inv.id,
			title: stu.name,
			subtitle: `${inv.term} · Class ${stu.className}-${stu.section}`,
			value: fmtInr(inv.amount - inv.paid),
			tone: "warn"
		};
	});
	const admissionRows = recent.map((s) => ({
		id: s.id,
		title: s.name,
		subtitle: `Adm #${s.admissionNo} · Class ${s.className}-${s.section}`,
		value: s.admissionDate
	}));
	switch (role) {
		case "super-admin": return {
			title: "Super Admin",
			subtitle: "Platform-wide health across schools, users, and modules.",
			tiles: [
				{
					label: "Schools",
					value: "3",
					hint: "1 primary · 2 campuses",
					icon: Building2,
					tone: "primary"
				},
				{
					label: "Total Students",
					value: String(stats.total),
					hint: `${stats.active} active`,
					icon: Users
				},
				{
					label: "Fees Collected (MTD)",
					value: fmtInr(stats.collected),
					icon: IndianRupee,
					tone: "success"
				},
				{
					label: "Outstanding",
					value: fmtInr(stats.outstanding),
					icon: CircleAlert,
					tone: "danger"
				}
			],
			primaryPanelTitle: "Recent admissions across branches",
			primaryRows: admissionRows,
			quickLinks: [
				{
					label: "Manage students",
					to: "/students",
					description: "SIS master list"
				},
				{
					label: "Fees & receipts",
					to: "/fees",
					description: "Collections & dues"
				},
				{
					label: "Attendance",
					to: "/attendance",
					description: "Class-wise marking"
				},
				{
					label: "Management overview",
					to: "/dashboard",
					description: "Executive summary"
				}
			]
		};
		case "principal": return {
			title: "Principal",
			subtitle: "School operations, academic performance, and approvals.",
			tiles: [
				{
					label: "Attendance Today",
					value: "92.4%",
					icon: UserCheck,
					tone: "success"
				},
				{
					label: "At-Risk Students",
					value: "18",
					hint: "Attendance < 75%",
					icon: CircleAlert,
					tone: "warning"
				},
				{
					label: "Marks Entry Pending",
					value: "6",
					hint: "Across 3 classes",
					icon: ClipboardList,
					tone: "warning"
				},
				{
					label: "Approvals Waiting",
					value: "9",
					hint: "Concessions & TC",
					icon: BadgeCheck,
					tone: "primary"
				}
			],
			primaryPanelTitle: "Recent admissions",
			primaryRows: admissionRows,
			quickLinks: [
				{
					label: "Attendance",
					to: "/attendance",
					description: "Section-wise marking"
				},
				{
					label: "Student directory",
					to: "/students"
				},
				{
					label: "Fees",
					to: "/fees"
				},
				{
					label: "Management overview",
					to: "/dashboard"
				}
			]
		};
		case "teacher": return {
			title: "Teacher",
			subtitle: "Your classes, attendance and grading for today.",
			tiles: [
				{
					label: "Today's Classes",
					value: "5",
					icon: CalendarClock,
					tone: "primary"
				},
				{
					label: "Attendance Pending",
					value: "2",
					hint: "Periods 3 & 5",
					icon: UserCheck,
					tone: "warning"
				},
				{
					label: "Homework to Review",
					value: "34",
					icon: ClipboardList
				},
				{
					label: "Marks Entry Pending",
					value: "1",
					hint: "Unit Test 2",
					icon: BookOpen,
					tone: "warning"
				}
			],
			primaryPanelTitle: "Today's timetable",
			primaryRows: [
				{
					id: "1",
					title: "Grade VIII-A · Mathematics",
					subtitle: "Period 1 · 08:30 – 09:15",
					value: "Done"
				},
				{
					id: "2",
					title: "Grade VII-B · Mathematics",
					subtitle: "Period 3 · 10:15 – 11:00",
					value: "Pending",
					tone: "warn"
				},
				{
					id: "3",
					title: "Grade IX-A · Algebra",
					subtitle: "Period 4 · 11:15 – 12:00",
					value: "Upcoming"
				},
				{
					id: "4",
					title: "Grade VI-C · Mathematics",
					subtitle: "Period 5 · 13:15 – 14:00",
					value: "Pending",
					tone: "warn"
				}
			],
			quickLinks: [
				{
					label: "Mark attendance",
					to: "/attendance"
				},
				{
					label: "Class students",
					to: "/students"
				},
				{
					label: "Fees (read-only)",
					to: "/fees"
				}
			]
		};
		case "student": return {
			title: "Student",
			subtitle: "Your classes, homework, results and fees.",
			tiles: [
				{
					label: "Attendance %",
					value: "94%",
					hint: "This term",
					icon: UserCheck,
					tone: "success"
				},
				{
					label: "Homework Pending",
					value: "3",
					icon: ClipboardList,
					tone: "warning"
				},
				{
					label: "Upcoming Exams",
					value: "2",
					hint: "This month",
					icon: BookOpen
				},
				{
					label: "Fee Status",
					value: "Paid",
					icon: IndianRupee,
					tone: "success"
				}
			],
			primaryPanelTitle: "Today's timetable",
			primaryRows: [
				{
					id: "1",
					title: "English",
					subtitle: "Period 1 · 08:30",
					value: "Mrs. Iyer"
				},
				{
					id: "2",
					title: "Mathematics",
					subtitle: "Period 2 · 09:20",
					value: "Mr. Rao"
				},
				{
					id: "3",
					title: "Science",
					subtitle: "Period 4 · 11:15",
					value: "Ms. Menon"
				},
				{
					id: "4",
					title: "Social Studies",
					subtitle: "Period 6 · 14:00",
					value: "Mr. Verma"
				}
			],
			quickLinks: [{
				label: "My attendance",
				to: "/attendance"
			}, {
				label: "Fee history",
				to: "/fees"
			}]
		};
		case "parent": return {
			title: "Parent",
			subtitle: "Your child's progress, attendance and dues.",
			tiles: [
				{
					label: "Child Attendance",
					value: "91%",
					hint: "Aarav · Grade VIII-A",
					icon: UserCheck,
					tone: "success"
				},
				{
					label: "Fee Outstanding",
					value: fmtInr(18500),
					hint: "Term 2 due",
					icon: CircleAlert,
					tone: "danger"
				},
				{
					label: "Homework Pending",
					value: "2",
					icon: ClipboardList,
					tone: "warning"
				},
				{
					label: "Latest Result",
					value: "A",
					hint: "Unit Test 1",
					icon: BookOpen,
					tone: "success"
				}
			],
			primaryPanelTitle: "Recent communication",
			primaryRows: [
				{
					id: "1",
					title: "PTM confirmation",
					subtitle: "Saturday, 10:00 AM",
					value: "Confirm"
				},
				{
					id: "2",
					title: "Transport route update",
					subtitle: "Route 4 · new pickup",
					value: "Info"
				},
				{
					id: "3",
					title: "Circular: Sports Day",
					subtitle: "Issued 2 days ago",
					value: "New"
				}
			],
			quickLinks: [{
				label: "Pay fees",
				to: "/fees",
				description: "Term 2 outstanding"
			}, {
				label: "Attendance history",
				to: "/attendance"
			}]
		};
		case "accountant": return {
			title: "Accounts",
			subtitle: "Daily collection, receivables and cash abstract.",
			tiles: [
				{
					label: "Today's Collection",
					value: fmtInr(184500),
					icon: Wallet,
					tone: "success"
				},
				{
					label: "Fees Outstanding",
					value: fmtInr(stats.outstanding),
					icon: CircleAlert,
					tone: "danger"
				},
				{
					label: "Receipts Issued",
					value: "42",
					hint: "Today",
					icon: IndianRupee
				},
				{
					label: "Cash on Hand",
					value: fmtInr(52300),
					icon: Wallet,
					tone: "warning"
				}
			],
			primaryPanelTitle: "Top overdue accounts",
			primaryRows: feeRows,
			quickLinks: [{
				label: "Fee collection",
				to: "/fees"
			}, {
				label: "Student ledger",
				to: "/students"
			}]
		};
		case "admission": return {
			title: "Admission CRM",
			subtitle: "Leads, follow-ups and admission conversions.",
			tiles: [
				{
					label: "New Leads",
					value: "27",
					hint: "This week",
					icon: Target,
					tone: "primary"
				},
				{
					label: "Follow-ups Due",
					value: "12",
					icon: CalendarClock,
					tone: "warning"
				},
				{
					label: "Applications",
					value: "38",
					icon: ClipboardList
				},
				{
					label: "Confirmed",
					value: "9",
					hint: "This month",
					icon: BadgeCheck,
					tone: "success"
				}
			],
			primaryPanelTitle: "Recent enquiries",
			primaryRows: [
				{
					id: "1",
					title: "Rohan Sharma · Grade V",
					subtitle: "Source: Website · 2h ago",
					value: "New"
				},
				{
					id: "2",
					title: "Sana Verma · UKG",
					subtitle: "Source: Walk-in · 5h ago",
					value: "Contacted"
				},
				{
					id: "3",
					title: "Aditi Nair · Grade IX",
					subtitle: "Source: Referral · yesterday",
					value: "Visit"
				},
				{
					id: "4",
					title: "Karan Iyer · Grade II",
					subtitle: "Source: Campaign · yesterday",
					value: "Application"
				}
			],
			quickLinks: [{
				label: "All students",
				to: "/students"
			}, {
				label: "Management overview",
				to: "/dashboard"
			}]
		};
	}
}
//#endregion
export { RoleDashboard as component };
