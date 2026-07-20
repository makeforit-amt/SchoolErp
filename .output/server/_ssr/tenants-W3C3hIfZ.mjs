//#region node_modules/.nitro/vite/services/ssr/assets/tenants-W3C3hIfZ.js
var DEFAULT_TENANT = {
	id: "tenant-default",
	slug: "vidyalaya",
	board: "State Board",
	udiseCode: "33XXXXXXXXX",
	emisSchoolCode: "EMIS-VPS-0001",
	branding: {
		primaryColor: "oklch(0.42 0.14 262)",
		faviconUrl: "/favicon.ico"
	},
	name: "Vidyalaya Public School",
	shortName: "VPS",
	motto: "Knowledge · Character · Excellence",
	affiliation: "Affiliated to CBSE · Affiliation No. 1234567",
	academicYear: "2025-26",
	admissionStatus: "Admissions Open for 2026-27",
	address: {
		line1: "123 Education Avenue",
		city: "Karaikal",
		state: "Puducherry",
		pincode: "609602",
		country: "India"
	},
	phone: "+91 4368 220 000",
	altPhone: "+91 98765 43210",
	email: "info@vidyalaya.edu.in",
	admissionsEmail: "admissions@vidyalaya.edu.in",
	workingHours: "Mon – Sat · 8:30 AM – 4:30 PM",
	social: {
		facebook: "https://facebook.com",
		instagram: "https://instagram.com",
		youtube: "https://youtube.com",
		linkedin: "https://linkedin.com"
	},
	mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=79.83%2C10.91%2C79.87%2C10.94&layer=mapnik",
	stats: {
		yearsOfExcellence: 42,
		students: 2400,
		faculty: 180,
		alumni: 15e3,
		boardResults: 100,
		achievements: 350
	}
};
var STMARYS_TENANT = {
	id: "tenant-stmarys",
	slug: "stmarys",
	board: "CBSE",
	udiseCode: "33YYYYYYYYY",
	emisSchoolCode: "EMIS-SMC-0002",
	branding: {
		primaryColor: "oklch(0.55 0.16 33)",
		faviconUrl: "/favicon.ico"
	},
	name: "St. Mary's Matriculation School",
	shortName: "SMMS",
	motto: "Faith · Wisdom · Service",
	affiliation: "Affiliated to CBSE · Affiliation No. 7654321",
	academicYear: "2025-26",
	admissionStatus: "Admissions Open for 2026-27",
	address: {
		line1: "45 Cathedral Road",
		city: "Chennai",
		state: "Tamil Nadu",
		pincode: "600086",
		country: "India"
	},
	phone: "+91 44 2811 0000",
	altPhone: "+91 90000 12345",
	email: "office@stmarys.edu.in",
	admissionsEmail: "admissions@stmarys.edu.in",
	workingHours: "Mon – Fri · 8:00 AM – 3:30 PM",
	social: DEFAULT_TENANT.social,
	mapEmbed: DEFAULT_TENANT.mapEmbed,
	stats: {
		yearsOfExcellence: 68,
		students: 3200,
		faculty: 210,
		alumni: 22e3,
		boardResults: 99,
		achievements: 400
	}
};
/** Every known tenant, keyed by slug. Replace with a DB query once live. */
var tenantRegistry = {
	[DEFAULT_TENANT.slug]: DEFAULT_TENANT,
	[STMARYS_TENANT.slug]: STMARYS_TENANT
};
var TENANT_STORAGE_KEY = "avtnova.tenant";
/**
* Client-side tenant resolution for local demos / preview.
* Priority: `?tenant=<slug>` query → remembered choice → hostname → default.
* A `?tenant=` choice is persisted so it survives navigation.
* In production this is replaced by server-side host resolution + a DB lookup.
*/
function resolveTenantFromClient() {
	if (typeof window === "undefined") return DEFAULT_TENANT;
	const q = new URLSearchParams(window.location.search).get("tenant");
	if (q && tenantRegistry[q]) {
		window.localStorage.setItem(TENANT_STORAGE_KEY, q);
		return tenantRegistry[q];
	}
	const stored = window.localStorage.getItem(TENANT_STORAGE_KEY);
	if (stored && tenantRegistry[stored]) return tenantRegistry[stored];
	return resolveTenant(window.location.host);
}
/** Extract a tenant slug from a hostname (`stmarys.avtnova.in` → `stmarys`). */
function slugFromHost(host) {
	if (!host) return null;
	const hostname = host.split(":")[0].toLowerCase();
	const byDomain = Object.values(tenantRegistry).find((t) => t.customDomain === hostname);
	if (byDomain) return byDomain.slug;
	const [sub] = hostname.split(".");
	if (!sub || sub === "www" || sub === "localhost" || sub === "app") return null;
	return sub;
}
/**
* Resolve the active tenant. `host` is optional so this works on both
* server (pass request host) and client (pass window.location.host).
* Falls back to DEFAULT_TENANT so the app always renders.
*/
function resolveTenant(host) {
	const slug = slugFromHost(host);
	return slug && tenantRegistry[slug] || DEFAULT_TENANT;
}
//#endregion
export { resolveTenantFromClient as n, DEFAULT_TENANT as t };
