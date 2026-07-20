import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { F as Lock, I as LoaderCircle, at as CircleCheck, rt as CircleX } from "./_libs/lucide-react.mjs";
import { _ as useNavigate, g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_auth.reset-password-Bp9nQ0rP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPassword() {
	const navigate = useNavigate();
	const [pw, setPw] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const checks = (0, import_react.useMemo)(() => [
		{
			label: "At least 8 characters",
			ok: pw.length >= 8
		},
		{
			label: "Uppercase & lowercase letters",
			ok: /[a-z]/.test(pw) && /[A-Z]/.test(pw)
		},
		{
			label: "Contains a number",
			ok: /\d/.test(pw)
		},
		{
			label: "Contains a symbol",
			ok: /[^A-Za-z0-9]/.test(pw)
		}
	], [pw]);
	const strength = checks.filter((c) => c.ok).length;
	const match = pw.length > 0 && pw === confirm;
	const canSubmit = strength === 4 && match;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold tracking-tight",
				children: "Set a new password"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 text-sm text-muted-foreground",
				children: "Choose a strong password to secure your account."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: async (e) => {
				e.preventDefault();
				if (!canSubmit) return;
				setPending(true);
				await new Promise((r) => setTimeout(r, 800));
				navigate({ to: "/login" });
			},
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PwField, {
					label: "New password",
					value: pw,
					onChange: setPw
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PwField, {
					label: "Confirm new password",
					value: confirm,
					onChange: setConfirm
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-2 flex gap-1",
					children: [
						0,
						1,
						2,
						3
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1.5 flex-1 rounded-full ${i < strength ? "bg-primary" : "bg-muted"}` }, i))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-1 text-xs",
					children: [checks.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-1.5",
						children: [c.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: c.ok ? "text-foreground" : "text-muted-foreground",
							children: c.label
						})]
					}, c.label)), confirm.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-1.5",
						children: [match ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: match ? "text-foreground" : "text-destructive",
							children: "Passwords match"
						})]
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: !canSubmit || pending,
					className: "h-11 w-full text-sm font-semibold",
					children: pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), " Updating…"] }) : "Update password"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 text-center text-sm text-muted-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/login",
				className: "font-medium text-primary hover:underline",
				children: "← Back to sign in"
			})
		})
	] });
}
function PwField({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
		className: "mb-1.5 block text-sm font-medium",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			type: "password",
			value,
			onChange: (e) => onChange(e.target.value),
			className: "h-11 pl-9"
		})]
	})] });
}
//#endregion
export { ResetPassword as component };
