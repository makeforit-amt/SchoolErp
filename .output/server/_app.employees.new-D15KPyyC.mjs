import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { C as Plus, Ot as ArrowLeft, f as Trash2 } from "./_libs/lucide-react.mjs";
import { _ as useNavigate, g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { i as masterOptions, n as employeeRepo } from "./_ssr/erp-store-BnHeydjc.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-Dg1urBTx.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { t as Checkbox } from "./_ssr/checkbox-kt6FvQcE.mjs";
import { t as Textarea } from "./_ssr/textarea-kko37XEX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.employees.new-D15KPyyC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AddEmployeePage() {
	const navigate = useNavigate();
	const [f, setF] = (0, import_react.useState)({
		createLogin: false,
		school: masterOptions.schools[0],
		branch: masterOptions.branches[0],
		department: "Administration",
		designation: "Executive",
		category: "Admin",
		shift: "General",
		gender: "Male",
		bloodGroup: "O+",
		joiningDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		qualifications: [{ qualification: "" }],
		experience: [{ organization: "" }]
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	const set = (k, v) => setF((s) => ({
		...s,
		[k]: v
	}));
	async function onSave() {
		if (!f.firstName || !f.lastName) {
			toast.error("Name is required");
			return;
		}
		if (!f.personalMobile) {
			toast.error("Personal mobile is required");
			return;
		}
		if (!f.personalEmail) {
			toast.error("Personal email is required");
			return;
		}
		setSaving(true);
		try {
			const e = employeeRepo.create(f);
			toast.success(`Employee ${e.name} created · ${e.employeeId}`);
			navigate({ to: "/employees" });
		} finally {
			setSaving(false);
		}
	}
	const qs = f.qualifications ?? [];
	const exp = f.experience ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "ghost",
				size: "sm",
				className: "mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/employees",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Employees"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Add Employee",
				description: "Onboard an employee — identity, employment, qualification, experience, address, bank, payroll and documents.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onSave,
					disabled: saving,
					children: saving ? "Saving…" : "Save Employee"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Identity"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Employee ID"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Auto",
								value: f.employeeId ?? "",
								onChange: (e) => set("employeeId", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Salutation"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.salutation ?? "",
								onChange: (e) => set("salutation", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "First Name *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.firstName ?? "",
								onChange: (e) => set("firstName", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Last Name *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.lastName ?? "",
								onChange: (e) => set("lastName", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "DOB"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								value: f.dob ?? "",
								onChange: (e) => set("dob", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Gender"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: f.gender,
								onValueChange: (v) => set("gender", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Male",
									children: "Male"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "Female",
									children: "Female"
								})] })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Blood Group"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: f.bloodGroup,
								onValueChange: (v) => set("bloodGroup", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.bloodGroups.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: b,
									children: b
								}, b)) })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Marital Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.maritalStatus ?? "",
								onChange: (e) => set("maritalStatus", e.target.value)
							})] })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Login Account"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 pt-6 text-sm sm:col-span-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								checked: f.createLogin,
								onCheckedChange: (v) => set("createLogin", Boolean(v))
							}), " Create login for this employee"]
						}), f.createLogin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Username"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.username ?? "",
								onChange: (e) => set("username", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Login Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.loginEmail ?? "",
								onChange: (e) => set("loginEmail", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Temporary Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "password",
								value: f.tempPassword ?? "",
								onChange: (e) => set("tempPassword", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 pt-6 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: f.forcePasswordChange,
									onCheckedChange: (v) => set("forcePasswordChange", Boolean(v))
								}), " Force password change"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: f.sendCredentials,
									onCheckedChange: (v) => set("sendCredentials", Boolean(v))
								}), " Send credentials via email/SMS"]
							})
						] }) : null]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Employment"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "School"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: f.school,
								onValueChange: (v) => set("school", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.schools.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									children: s
								}, s)) })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Branch"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: f.branch,
								onValueChange: (v) => set("branch", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.branches.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									children: s
								}, s)) })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Department"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: f.department,
								onValueChange: (v) => set("department", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.departments.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									children: s
								}, s)) })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Designation"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.designation ?? "",
								onChange: (e) => set("designation", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: f.category,
								onValueChange: (v) => set("category", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.categories.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									children: s
								}, s)) })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Employment Type"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.employmentType ?? "",
								onChange: (e) => set("employmentType", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Joining Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								value: f.joiningDate,
								onChange: (e) => set("joiningDate", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Reporting Manager"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.reportingManager ?? "",
								onChange: (e) => set("reportingManager", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Shift"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: f.shift,
								onValueChange: (v) => set("shift", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.shifts.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									children: s
								}, s)) })]
							})] })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Contact"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Personal Mobile *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.personalMobile ?? "",
								onChange: (e) => set("personalMobile", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Official Mobile"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.officialMobile ?? "",
								onChange: (e) => set("officialMobile", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Personal Email *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.personalEmail ?? "",
								onChange: (e) => set("personalEmail", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Official Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.officialEmail ?? "",
								onChange: (e) => set("officialEmail", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Emergency Contact"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.emergencyContact ?? "",
								onChange: (e) => set("emergencyContact", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Current Address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 2,
									value: f.currentAddress ?? "",
									onChange: (e) => set("currentAddress", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: "Permanent Address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 2,
									value: f.permanentAddress ?? "",
									onChange: (e) => set("permanentAddress", e.target.value)
								})]
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base",
							children: "Qualifications"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => set("qualifications", [...qs, { qualification: "" }]),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add"]
						})]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Qualification" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Degree" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Institution" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Year" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "%" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: qs.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8",
							value: q.qualification,
							onChange: (e) => set("qualifications", qs.map((r, ix) => ix === i ? {
								...r,
								qualification: e.target.value
							} : r))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8",
							value: q.degree ?? "",
							onChange: (e) => set("qualifications", qs.map((r, ix) => ix === i ? {
								...r,
								degree: e.target.value
							} : r))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8",
							value: q.institution ?? "",
							onChange: (e) => set("qualifications", qs.map((r, ix) => ix === i ? {
								...r,
								institution: e.target.value
							} : r))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8 w-24",
							value: q.year ?? "",
							onChange: (e) => set("qualifications", qs.map((r, ix) => ix === i ? {
								...r,
								year: e.target.value
							} : r))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8 w-20",
							value: q.percentage ?? "",
							onChange: (e) => set("qualifications", qs.map((r, ix) => ix === i ? {
								...r,
								percentage: e.target.value
							} : r))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => set("qualifications", qs.filter((_, ix) => ix !== i)),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
						}) })
					] }, i)) })] }) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base",
							children: "Experience"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => set("experience", [...exp, { organization: "" }]),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add"]
						})]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Organization" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Designation" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "From" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "To" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Years" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: exp.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8",
							value: r.organization,
							onChange: (e) => set("experience", exp.map((x, ix) => ix === i ? {
								...x,
								organization: e.target.value
							} : x))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8",
							value: r.designation ?? "",
							onChange: (e) => set("experience", exp.map((x, ix) => ix === i ? {
								...x,
								designation: e.target.value
							} : x))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8",
							type: "date",
							value: r.from ?? "",
							onChange: (e) => set("experience", exp.map((x, ix) => ix === i ? {
								...x,
								from: e.target.value
							} : x))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8",
							type: "date",
							value: r.to ?? "",
							onChange: (e) => set("experience", exp.map((x, ix) => ix === i ? {
								...x,
								to: e.target.value
							} : x))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8 w-20",
							value: r.years ?? "",
							onChange: (e) => set("experience", exp.map((x, ix) => ix === i ? {
								...x,
								years: e.target.value
							} : x))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => set("experience", exp.filter((_, ix) => ix !== i)),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
						}) })
					] }, i)) })] }) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "ID · Bank · Payroll"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Aadhaar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.aadhaar ?? "",
								onChange: (e) => set("aadhaar", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "PAN"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.pan ?? "",
								onChange: (e) => set("pan", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Account Holder"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.bankAccountHolder ?? "",
								onChange: (e) => set("bankAccountHolder", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Bank"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.bankName ?? "",
								onChange: (e) => set("bankName", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Account #"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.bankAccountNumber ?? "",
								onChange: (e) => set("bankAccountNumber", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "IFSC"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.ifsc ?? "",
								onChange: (e) => set("ifsc", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "UPI ID"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: f.upiId ?? "",
								onChange: (e) => set("upiId", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "Basic Salary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: f.basic ?? 0,
								onChange: (e) => set("basic", Number(e.target.value) || 0)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "HRA"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: f.hra ?? 0,
								onChange: (e) => set("hra", Number(e.target.value) || 0)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs",
								children: "DA"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: f.da ?? 0,
								onChange: (e) => set("da", Number(e.target.value) || 0)
							})] })
						]
					})] })
				]
			})
		]
	});
}
//#endregion
export { AddEmployeePage as component };
