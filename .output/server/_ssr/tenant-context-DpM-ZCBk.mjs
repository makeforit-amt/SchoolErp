import { r as __toESM } from "../_runtime.mjs";
import { n as resolveTenantFromClient, t as DEFAULT_TENANT } from "./tenants-W3C3hIfZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tenant-context-DpM-ZCBk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATE_BOARD = {
	code: "State Board",
	label: "Tamil Nadu State Board (Samacheer Kalvi)",
	compliance: {
		emis: true,
		udise: true,
		rte: true,
		community: true,
		boardExam: "SSLC / HSC"
	},
	terms: [
		{
			key: "fa1",
			label: "FA 1",
			weightage: 10
		},
		{
			key: "fa2",
			label: "FA 2",
			weightage: 10
		},
		{
			key: "sa1",
			label: "SA 1 (Term 1)",
			weightage: 30
		},
		{
			key: "fa3",
			label: "FA 3",
			weightage: 10
		},
		{
			key: "fa4",
			label: "FA 4",
			weightage: 10
		},
		{
			key: "sa2",
			label: "SA 2 (Term 2)",
			weightage: 30
		}
	],
	gradeBands: [
		{
			grade: "A+",
			min: 91,
			max: 100,
			remark: "Outstanding"
		},
		{
			grade: "A",
			min: 81,
			max: 90,
			remark: "Excellent"
		},
		{
			grade: "B+",
			min: 71,
			max: 80,
			remark: "Very Good"
		},
		{
			grade: "B",
			min: 61,
			max: 70,
			remark: "Good"
		},
		{
			grade: "C",
			min: 51,
			max: 60,
			remark: "Average"
		},
		{
			grade: "D",
			min: 35,
			max: 50,
			remark: "Pass"
		},
		{
			grade: "E",
			min: 0,
			max: 34,
			remark: "Needs Improvement"
		}
	],
	reportCard: "marks-grade"
};
var boardPresets = {
	"State Board": STATE_BOARD,
	CBSE: {
		code: "CBSE",
		label: "Central Board of Secondary Education (CBSE)",
		compliance: {
			emis: false,
			udise: true,
			rte: true,
			community: true,
			boardExam: "AISSE (X) / AISSCE (XII)"
		},
		terms: [
			{
				key: "pt1",
				label: "Periodic Test 1",
				weightage: 10
			},
			{
				key: "ht",
				label: "Half Yearly",
				weightage: 30
			},
			{
				key: "pt2",
				label: "Periodic Test 2",
				weightage: 10
			},
			{
				key: "annual",
				label: "Annual Exam",
				weightage: 50
			}
		],
		gradeBands: [
			{
				grade: "A1",
				min: 91,
				max: 100,
				point: 10,
				remark: "Outstanding"
			},
			{
				grade: "A2",
				min: 81,
				max: 90,
				point: 9,
				remark: "Excellent"
			},
			{
				grade: "B1",
				min: 71,
				max: 80,
				point: 8,
				remark: "Very Good"
			},
			{
				grade: "B2",
				min: 61,
				max: 70,
				point: 7,
				remark: "Good"
			},
			{
				grade: "C1",
				min: 51,
				max: 60,
				point: 6,
				remark: "Fair"
			},
			{
				grade: "C2",
				min: 41,
				max: 50,
				point: 5,
				remark: "Average"
			},
			{
				grade: "D",
				min: 33,
				max: 40,
				point: 4,
				remark: "Pass"
			},
			{
				grade: "E",
				min: 0,
				max: 32,
				point: 0,
				remark: "Needs Improvement"
			}
		],
		reportCard: "cgpa-grade"
	},
	ICSE: {
		...STATE_BOARD,
		code: "ICSE",
		label: "Indian Certificate of Secondary Education (ICSE)",
		compliance: {
			emis: false,
			udise: true,
			rte: false,
			community: false,
			boardExam: "ICSE (X) / ISC (XII)"
		}
	},
	Matriculation: {
		...STATE_BOARD,
		code: "Matriculation",
		label: "Tamil Nadu Matriculation"
	}
};
function getBoardPreset(code) {
	return boardPresets[code] ?? STATE_BOARD;
}
var TenantContext = (0, import_react.createContext)({
	tenant: DEFAULT_TENANT,
	board: getBoardPreset(DEFAULT_TENANT.board)
});
function TenantProvider({ children, initial }) {
	const [tenant, setTenant] = (0, import_react.useState)(initial ?? DEFAULT_TENANT);
	(0, import_react.useEffect)(() => {
		if (initial) return;
		setTenant(resolveTenantFromClient());
	}, [initial]);
	const value = (0, import_react.useMemo)(() => ({
		tenant,
		board: getBoardPreset(tenant.board)
	}), [tenant]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TenantContext.Provider, {
		value,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TenantBrandingEffect, { tenant }), children]
	});
}
/** Access the active tenant's identity + branding. */
function useTenant() {
	return (0, import_react.useContext)(TenantContext).tenant;
}
/**
* Applies the tenant's favicon + primary color to the live document.
* Client-only side effect — no output, hydration-safe.
*/
function TenantBrandingEffect({ tenant }) {
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		document.documentElement.style.setProperty("--primary", tenant.branding.primaryColor);
		document.documentElement.style.setProperty("--sidebar-primary", tenant.branding.primaryColor);
		let link = document.querySelector("link[rel=\"icon\"]");
		if (!link) {
			link = document.createElement("link");
			link.rel = "icon";
			document.head.appendChild(link);
		}
		link.href = tenant.branding.faviconUrl;
	}, [tenant]);
	return null;
}
//#endregion
export { useTenant as n, TenantProvider as t };
