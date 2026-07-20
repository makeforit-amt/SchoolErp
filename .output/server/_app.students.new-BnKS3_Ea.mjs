import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { Ot as ArrowLeft, b as Save, nt as Circle } from "./_libs/lucide-react.mjs";
import { _ as useNavigate, g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as PageHeader } from "./_ssr/page-header-Cnbh0Y7f.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { a as studentRepo, i as masterOptions } from "./_ssr/erp-store-BnHeydjc.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-Dg1urBTx.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { t as Checkbox } from "./_ssr/checkbox-kt6FvQcE.mjs";
import { t as Textarea } from "./_ssr/textarea-kko37XEX.mjs";
import { n as Item2, r as Root2, t as Indicator } from "./_libs/@radix-ui/react-radio-group+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.students.new-BnKS3_Ea.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RadioGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root2, {
		className: cn("grid gap-2", className),
		...props,
		ref
	});
});
RadioGroup.displayName = Root2.displayName;
var RadioGroupItem = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
		ref,
		className: cn("aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Indicator, {
			className: "flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-3.5 w-3.5 fill-primary" })
		})
	});
});
RadioGroupItem.displayName = Item2.displayName;
function Field({ label, required, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			className: "text-xs font-medium",
			children: [label, required ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-destructive",
				children: " *"
			}) : null]
		}), children]
	});
}
function AddStudentPage() {
	const navigate = useNavigate();
	const [f, setF] = (0, import_react.useState)({
		academicYear: "2026-27",
		school: masterOptions.schools[0],
		branch: masterOptions.branches[0],
		entryType: "New Admission",
		board: "CBSE",
		medium: "English",
		gender: "Male",
		bloodGroup: "O+",
		transport: false,
		primaryContact: "Father",
		className: "VI",
		section: "A"
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	const set = (k, v) => setF((s) => ({
		...s,
		[k]: v
	}));
	function validate() {
		for (const k of [
			"firstName",
			"lastName",
			"dob",
			"className",
			"section",
			"currentRollNo",
			"mobile",
			"email",
			"address"
		]) if (!f[k]) return `Missing ${String(k)}`;
		if (!studentRepo.isRollNoUnique({
			academicYear: f.academicYear,
			school: f.school,
			branch: f.branch,
			className: f.className,
			section: f.section,
			rollNo: f.currentRollNo
		})) return `Roll No ${f.currentRollNo} already used in ${f.className}-${f.section}`;
		return null;
	}
	async function onSaveContinue() {
		const err = validate();
		if (err) {
			toast.error(err);
			return;
		}
		setSaving(true);
		try {
			const created = studentRepo.create(f);
			toast.success(`Student ${created.name} saved · ${created.admissionNo}`);
			navigate({
				to: "/fees/student/$id/admission",
				params: { id: created.id }
			});
		} finally {
			setSaving(false);
		}
	}
	async function onSaveOnly() {
		const err = validate();
		if (err) {
			toast.error(err);
			return;
		}
		setSaving(true);
		try {
			const created = studentRepo.create(f);
			toast.success(`Student ${created.name} saved`);
			navigate({
				to: "/students/$id",
				params: { id: created.id }
			});
		} finally {
			setSaving(false);
		}
	}
	const isNew = f.entryType === "New Admission";
	const isExisting = f.entryType === "Existing Student";
	const isTransfer = f.entryType === "Transfer In";
	const isMigration = f.entryType === "Migration Import";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "ghost",
				size: "sm",
				className: "mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/students",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-1 h-4 w-4" }), " Students"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Add Student",
				description: "Complete admission form. On save the system creates the enrollment, generates admission #, opens the fee account and takes you to fee collection.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					onClick: onSaveOnly,
					disabled: saving,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-1 h-4 w-4" }), " Save Draft"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					onClick: onSaveContinue,
					disabled: saving,
					children: saving ? "Saving…" : "Save & Continue to Fees →"
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Academic Context"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Academic Year",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.academicYear,
									onValueChange: (v) => set("academicYear", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.academicYears.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: y,
										children: y
									}, y)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "School",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.school,
									onValueChange: (v) => set("school", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.schools.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s,
										children: s
									}, s)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Branch",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.branch,
									onValueChange: (v) => set("branch", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.branches.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s,
										children: s
									}, s)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Student Entry Type",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.entryType,
									onValueChange: (v) => set("entryType", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.entryTypes.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s,
										children: s
									}, s)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Board",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.board,
									onValueChange: (v) => set("board", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.boards.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s,
										children: s
									}, s)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Medium",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.medium,
									onValueChange: (v) => set("medium", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.mediums.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s,
										children: s
									}, s)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Admission Class",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.className,
									onValueChange: (v) => set("className", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.classes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c,
										children: c
									}, c)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Section",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.section,
									onValueChange: (v) => set("section", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.sections.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c,
										children: c
									}, c)) })]
								})
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Identity & Roll Numbers"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Admission Number",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Auto-generate if empty",
									value: f.admissionNo ?? "",
									onChange: (e) => set("admissionNo", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "EMIS Number",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.emisNumber ?? "",
									onChange: (e) => set("emisNumber", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Current Roll Number",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.currentRollNo ?? "",
									onChange: (e) => set("currentRollNo", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Existing / Previous Roll No",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.previousRollNo ?? "",
									onChange: (e) => set("previousRollNo", e.target.value)
								})
							}),
							isExisting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Previous Academic Year",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.previousClass ?? "",
										onChange: (e) => set("previousClass", e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Previous Class",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.previousClass ?? "",
										onChange: (e) => set("previousClass", e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Previous Section",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.previousSection ?? "",
										onChange: (e) => set("previousSection", e.target.value)
									})
								})
							] }) : null,
							isTransfer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Previous School",
									required: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.previousSchool ?? "",
										onChange: (e) => set("previousSchool", e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Previous Admission #",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.previousAdmissionNo ?? "",
										onChange: (e) => set("previousAdmissionNo", e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "TC Details",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.tcDetails ?? "",
										onChange: (e) => set("tcDetails", e.target.value)
									})
								})
							] }) : null,
							isMigration ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Legacy Student ID",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.legacyStudentId ?? "",
										onChange: (e) => set("legacyStudentId", e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Legacy Admission #",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.legacyAdmissionNo ?? "",
										onChange: (e) => set("legacyAdmissionNo", e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Migration Source",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: f.migrationSource ?? "",
										onChange: (e) => set("migrationSource", e.target.value)
									})
								})
							] }) : null,
							isNew ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "col-span-full text-xs text-muted-foreground",
								children: "New admission — Current Roll No is required. Existing Roll No may be empty."
							}) : null
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Personal Details"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "First Name",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.firstName ?? "",
									onChange: (e) => set("firstName", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Middle Name",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.middleName ?? "",
									onChange: (e) => set("middleName", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Last Name",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.lastName ?? "",
									onChange: (e) => set("lastName", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Display Name",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.displayName ?? "",
									onChange: (e) => set("displayName", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Date of Birth",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "date",
									value: f.dob ?? "",
									onChange: (e) => set("dob", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Gender",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
									value: f.gender,
									onValueChange: (v) => set("gender", v),
									className: "flex gap-4 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: "Male" }), " Male"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: "Female" }), " Female"]
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Blood Group",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: f.bloodGroup,
									onValueChange: (v) => set("bloodGroup", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: masterOptions.bloodGroups.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s,
										children: s
									}, s)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Nationality",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.nationality ?? "Indian",
									onChange: (e) => set("nationality", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Mother Tongue",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.motherTongue ?? "",
									onChange: (e) => set("motherTongue", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Religion",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.religion ?? "",
									onChange: (e) => set("religion", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Community",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.community ?? "",
									onChange: (e) => set("community", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Scholarship",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.scholarship ?? "",
									onChange: (e) => set("scholarship", e.target.value)
								})
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Contact & Logistics"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Mobile",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: f.mobile ?? "",
									onChange: (e) => set("mobile", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Email",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "email",
									value: f.email ?? "",
									onChange: (e) => set("email", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Address",
								required: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 2,
									value: f.address ?? "",
									onChange: (e) => set("address", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2 pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										checked: f.transport,
										onCheckedChange: (v) => set("transport", Boolean(v))
									}), " Transport required"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										checked: f.hostel,
										onCheckedChange: (v) => set("hostel", Boolean(v))
									}), " Hostel required"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Medical Details",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 2,
									value: f.medicalDetails ?? "",
									onChange: (e) => set("medicalDetails", e.target.value)
								})
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Parent / Guardian"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium col-span-full",
										children: "Father"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Name",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.fatherName ?? "",
											onChange: (e) => set("fatherName", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Mobile",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.fatherMobile ?? "",
											onChange: (e) => set("fatherMobile", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Email",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.fatherEmail ?? "",
											onChange: (e) => set("fatherEmail", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Occupation",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.fatherOccupation ?? "",
											onChange: (e) => set("fatherOccupation", e.target.value)
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium col-span-full",
										children: "Mother"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Name",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.motherName ?? "",
											onChange: (e) => set("motherName", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Mobile",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.motherMobile ?? "",
											onChange: (e) => set("motherMobile", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Email",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.motherEmail ?? "",
											onChange: (e) => set("motherEmail", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Occupation",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.motherOccupation ?? "",
											onChange: (e) => set("motherOccupation", e.target.value)
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium col-span-full",
										children: "Guardian (optional)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Name",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.guardianName ?? "",
											onChange: (e) => set("guardianName", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Relationship",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.guardianRelation ?? "",
											onChange: (e) => set("guardianRelation", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Mobile",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: f.guardianMobile ?? "",
											onChange: (e) => set("guardianMobile", e.target.value)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Primary Contact",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: f.primaryContact,
											onValueChange: (v) => set("primaryContact", v),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "Father",
													children: "Father"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "Mother",
													children: "Mother"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "Guardian",
													children: "Guardian"
												})
											] })]
										})
									})
								]
							})
						]
					})] })
				]
			})
		]
	});
}
//#endregion
export { AddStudentPage as component };
