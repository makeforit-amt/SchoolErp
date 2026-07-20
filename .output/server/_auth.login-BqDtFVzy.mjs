import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { F as Lock, I as LoaderCircle, K as GraduationCap, Tt as AtSign, X as Eye, Z as EyeOff, a as Wallet, bt as Briefcase, c as UserCog, g as ShieldCheck, h as Sparkles, o as Users, s as UserRound, yt as Building2 } from "./_libs/lucide-react.mjs";
import { _ as useNavigate, g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as isDemoEnabled, n as demoAccounts, o as setDemoSession, r as findDemoAccount } from "./_ssr/demo-auth-BMcCABl7.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { t as Checkbox } from "./_ssr/checkbox-kt6FvQcE.mjs";
import { n as AlertDescription, t as Alert } from "./_ssr/alert-a0qC4ePy.mjs";
import { n as stringType, t as objectType } from "./_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_auth.login-BqDtFVzy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var roleIcon = {
	"super-admin": UserCog,
	principal: Building2,
	teacher: UserRound,
	student: GraduationCap,
	parent: Users,
	accountant: Wallet,
	admission: Briefcase
};
var schema = objectType({
	username: stringType().trim().min(3, "Please enter your username, email or mobile"),
	password: stringType().min(6, "Password must be at least 6 characters")
});
function LoginPage() {
	const navigate = useNavigate();
	const demoEnabled = isDemoEnabled();
	const [selectedRole, setSelectedRole] = (0, import_react.useState)("principal");
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [errors, setErrors] = (0, import_react.useState)({});
	function loadDemoCredentials(account) {
		setSelectedRole(account.role);
		setUsername(account.email);
		setPassword(account.password);
		setError(null);
		setErrors({});
		setNotice(`Demo credentials loaded for ${account.label}. Click Sign in to continue.`);
	}
	async function onSubmit(e) {
		e.preventDefault();
		setError(null);
		setNotice(null);
		const res = schema.safeParse({
			username,
			password
		});
		if (!res.success) {
			const errs = {};
			res.error.issues.forEach((i) => errs[i.path[0]] = i.message);
			setErrors(errs);
			return;
		}
		setErrors({});
		setPending(true);
		await new Promise((r) => setTimeout(r, 700));
		const account = findDemoAccount(username, password);
		if (!account) {
			setPending(false);
			setError("Those credentials didn't match a demo account. Use one of the demo role cards below to auto-fill.");
			return;
		}
		setDemoSession(account);
		setPending(false);
		navigate({ to: account.landing });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-7",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold tracking-tight text-foreground",
				children: "Welcome back"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 text-sm text-muted-foreground",
				children: "Sign in to access your school portal."
			})]
		}),
		error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
			variant: "destructive",
			className: "mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDescription, { children: error })
		}),
		notice && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
			className: "mb-4 border-primary/30 bg-primary/5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDescription, { children: notice })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			noValidate: true,
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "username",
						className: "mb-1.5 block text-sm font-medium",
						children: "Email, Mobile Number or User ID"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "username",
							name: "username",
							type: "text",
							autoComplete: "username",
							placeholder: "you@example.com",
							value: username,
							onChange: (e) => setUsername(e.target.value),
							"aria-invalid": !!errors.username,
							className: "h-11 pl-9"
						})]
					}),
					errors.username && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-destructive",
						children: errors.username
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "password",
							className: "text-sm font-medium",
							children: "Password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/forgot-password",
							className: "text-xs font-medium text-primary hover:underline",
							children: "Forgot password?"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "password",
								name: "password",
								type: showPw ? "text" : "password",
								autoComplete: "current-password",
								placeholder: "Enter your password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								"aria-invalid": !!errors.password,
								className: "h-11 pl-9 pr-10"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowPw((v) => !v),
								"aria-label": showPw ? "Hide password" : "Show password",
								className: "absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground",
								children: showPw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
							})
						]
					}),
					errors.password && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-destructive",
						children: errors.password
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2 text-sm text-foreground/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						id: "remember",
						name: "remember"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Keep me signed in on this device" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: pending,
					className: "h-11 w-full text-sm font-semibold",
					children: pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), " Signing in…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), " Sign in securely"] })
				})
			]
		}),
		demoEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
					children: "Try Demo Access"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-[11px] text-muted-foreground",
					children: "Development preview — credentials auto-fill for review."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400",
					children: "Demo"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
				children: demoAccounts.map((a) => {
					const Icon = roleIcon[a.role];
					const active = selectedRole === a.role;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => loadDemoCredentials(a),
						className: cn("group flex flex-col items-start gap-1 rounded-lg border p-2.5 text-left transition-colors", active ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40 hover:bg-accent/50"),
						"aria-pressed": active,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex w-full items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("h-3.5 w-3.5", active ? "text-primary" : "text-muted-foreground") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-foreground",
								children: a.label
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "line-clamp-2 text-[11px] leading-snug text-muted-foreground",
							children: a.description
						})]
					}, a.role);
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-8 text-center text-xs text-muted-foreground",
			children: [
				"Need help? Email",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "mailto:support@vidyalaya.edu.in",
					className: "font-medium text-primary hover:underline",
					children: "support@vidyalaya.edu.in"
				})
			]
		})
	] });
}
//#endregion
export { LoginPage as component };
