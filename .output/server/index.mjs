globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx+unenv.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/alert-DRQMbm1c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ff-7J1QRkp6EY/UNfWHp5h4wYnTYFM\"",
		"mtime": "2026-07-18T16:41:48.522Z",
		"size": 1023,
		"path": "../public/assets/alert-DRQMbm1c.js"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-07-08T16:16:38.000Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/checkbox-C6MB4f9l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fd0-frzPVm6FB1WnsUDycnBE4RxLQSg\"",
		"mtime": "2026-07-18T16:41:48.523Z",
		"size": 4048,
		"path": "../public/assets/checkbox-C6MB4f9l.js"
	},
	"/assets/admission-cta-CcxmZKFU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6ee-DwGyy/3xnhR/Ebyoh2XSYW098SQ\"",
		"mtime": "2026-07-18T16:41:48.521Z",
		"size": 1774,
		"path": "../public/assets/admission-cta-CcxmZKFU.js"
	},
	"/assets/Combination-CaX--Y5a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e7e-MD6OUo9+UXWaLHO/DTPuzkg1zUw\"",
		"mtime": "2026-07-18T16:41:48.445Z",
		"size": 20094,
		"path": "../public/assets/Combination-CaX--Y5a.js"
	},
	"/assets/dist--J9vRyXl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110b-5jBUurJBMzY2gbVLziPQ8NycIEA\"",
		"mtime": "2026-07-18T16:41:48.524Z",
		"size": 4363,
		"path": "../public/assets/dist--J9vRyXl.js"
	},
	"/assets/dist-1RjzLmN5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"aa5-sHIahnlH5W0v6HMFYH79eymea84\"",
		"mtime": "2026-07-18T16:41:48.526Z",
		"size": 2725,
		"path": "../public/assets/dist-1RjzLmN5.js"
	},
	"/assets/demo-auth-D4gwoYfU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7b1-c7j6BXkgVYELWX3EmFkx92mgyYU\"",
		"mtime": "2026-07-18T16:41:48.524Z",
		"size": 1969,
		"path": "../public/assets/demo-auth-D4gwoYfU.js"
	},
	"/assets/dist-Bp88S119.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"67fa-p00ZJFJoGsqgp0TYsk2pvJQDMRc\"",
		"mtime": "2026-07-18T16:41:48.527Z",
		"size": 26618,
		"path": "../public/assets/dist-Bp88S119.js"
	},
	"/assets/dist-C3zYTwTt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a1-826N2zxZ92TJE87XHfXYHYdD55w\"",
		"mtime": "2026-07-18T16:41:48.528Z",
		"size": 417,
		"path": "../public/assets/dist-C3zYTwTt.js"
	},
	"/assets/dist-CJFL7nuA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e25-Hu+nzMxfVWNDCh4ZpFoN0CHSWjw\"",
		"mtime": "2026-07-18T16:41:48.528Z",
		"size": 3621,
		"path": "../public/assets/dist-CJFL7nuA.js"
	},
	"/assets/dist-D7OtQdJY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"252-aQrvCWQCdfPOBCTjsSrUYLNT07g\"",
		"mtime": "2026-07-18T16:41:48.529Z",
		"size": 594,
		"path": "../public/assets/dist-D7OtQdJY.js"
	},
	"/assets/dist-DqhMZNPJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"85c-2B3qjQ3bCVu2a1FacHp1QMLsWOo\"",
		"mtime": "2026-07-18T16:41:48.530Z",
		"size": 2140,
		"path": "../public/assets/dist-DqhMZNPJ.js"
	},
	"/assets/erp-data-aGxQuG4I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11c8-spJmoTT4pX4QpUtM6q86zu2qbF0\"",
		"mtime": "2026-07-18T16:41:48.532Z",
		"size": 4552,
		"path": "../public/assets/erp-data-aGxQuG4I.js"
	},
	"/assets/dist-DFGLiHMA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12a-juhUn+fmJr29Sq/DceXl91nZqfM\"",
		"mtime": "2026-07-18T16:41:48.530Z",
		"size": 298,
		"path": "../public/assets/dist-DFGLiHMA.js"
	},
	"/assets/input-DP3QfxjB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"291-CCcM2LZjDJwoAgtEKf84qrM/+7c\"",
		"mtime": "2026-07-18T16:41:48.532Z",
		"size": 657,
		"path": "../public/assets/input-DP3QfxjB.js"
	},
	"/assets/label-DiulaIsw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"406-3ZYyBf4dmzRYOY+LwZG/Gt0kxb0\"",
		"mtime": "2026-07-18T16:41:48.534Z",
		"size": 1030,
		"path": "../public/assets/label-DiulaIsw.js"
	},
	"/assets/link-C4ID-Da4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1148-mqghHm3gEby91wOhVJKuvb0c5IY\"",
		"mtime": "2026-07-18T16:41:48.535Z",
		"size": 4424,
		"path": "../public/assets/link-C4ID-Da4.js"
	},
	"/assets/jsx-runtime-DUAcabCT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42a-6CWT3JsIzkgrrMo5qQ6L1UWEbvM\"",
		"mtime": "2026-07-18T16:41:48.533Z",
		"size": 1066,
		"path": "../public/assets/jsx-runtime-DUAcabCT.js"
	},
	"/assets/index-CdcIBXVK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d79f-17b5U6ofeIl6Y59WWkZXY+xTClE\"",
		"mtime": "2026-07-18T16:41:48.444Z",
		"size": 448415,
		"path": "../public/assets/index-CdcIBXVK.js"
	},
	"/assets/mock-data-DtChBOBt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88e-bA0wMEc50aTb9fYGL2OaV6pR8QM\"",
		"mtime": "2026-07-18T16:41:48.538Z",
		"size": 2190,
		"path": "../public/assets/mock-data-DtChBOBt.js"
	},
	"/assets/matchContext-BvtPRCzp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"333-xHWgB9BTMemVbGR4HmncjbAS98g\"",
		"mtime": "2026-07-18T16:41:48.537Z",
		"size": 819,
		"path": "../public/assets/matchContext-BvtPRCzp.js"
	},
	"/assets/page-hero-Dzz_tf6f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a5-wOsLHhzXLq6Hi5aMZR8HWid8L+k\"",
		"mtime": "2026-07-18T16:41:48.540Z",
		"size": 1445,
		"path": "../public/assets/page-hero-Dzz_tf6f.js"
	},
	"/assets/module-hub-Cq6Un9_c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e0-0wBWxFFdHNP8Z6vF1m91xL8FUPA\"",
		"mtime": "2026-07-18T16:41:48.538Z",
		"size": 2272,
		"path": "../public/assets/module-hub-Cq6Un9_c.js"
	},
	"/assets/lucide-react-BXIwu2tX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"95479-5ehKX9/o3U7mzOXZB3/DDL40QkE\"",
		"mtime": "2026-07-18T16:41:48.537Z",
		"size": 611449,
		"path": "../public/assets/lucide-react-BXIwu2tX.js"
	},
	"/assets/react-dom-BfgrvBr9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e03-gvw47VCSrXgqVPtFXCO9rcJGhIo\"",
		"mtime": "2026-07-18T16:41:48.540Z",
		"size": 3587,
		"path": "../public/assets/react-dom-BfgrvBr9.js"
	},
	"/assets/select-y_O4g3Am.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"574e-4V99pYh6zZXJ+W5CDhi/am97cZM\"",
		"mtime": "2026-07-18T16:41:48.541Z",
		"size": 22350,
		"path": "../public/assets/select-y_O4g3Am.js"
	},
	"/assets/sheet-Bj9sLPyT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22de-UQQ9krjoJUq9DZrgc2JlfD3GIhk\"",
		"mtime": "2026-07-18T16:41:48.543Z",
		"size": 8926,
		"path": "../public/assets/sheet-Bj9sLPyT.js"
	},
	"/assets/simple-page-Bowc1_sZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36e-kNtE41OUXd0tx5WrwzMnV7CXzt0\"",
		"mtime": "2026-07-18T16:41:48.543Z",
		"size": 878,
		"path": "../public/assets/simple-page-Bowc1_sZ.js"
	},
	"/assets/table-D6ckKWPi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"690-qLKYeW9iYQ0mfd5u5+73DXOE+g0\"",
		"mtime": "2026-07-18T16:41:48.544Z",
		"size": 1680,
		"path": "../public/assets/table-D6ckKWPi.js"
	},
	"/assets/textarea-BICcWzN7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22b-togeMlE1mJ5hVy7RsJorGYdnqvs\"",
		"mtime": "2026-07-18T16:41:48.545Z",
		"size": 555,
		"path": "../public/assets/textarea-BICcWzN7.js"
	},
	"/assets/styles-SavJPEcB.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"18f7d-9013SAbwCOltqiMXVrRns68jb88\"",
		"mtime": "2026-07-18T16:41:48.547Z",
		"size": 102269,
		"path": "../public/assets/styles-SavJPEcB.css"
	},
	"/assets/tabs-BrxQMLJo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dae-qV5/Phoqb3Dl9LDG/Voc4jFDUas\"",
		"mtime": "2026-07-18T16:41:48.545Z",
		"size": 3502,
		"path": "../public/assets/tabs-BrxQMLJo.js"
	},
	"/assets/useStore-CW-x9J-h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4acc-J0hwC408151iatx8E4OlyyGrHLM\"",
		"mtime": "2026-07-18T16:41:48.546Z",
		"size": 19148,
		"path": "../public/assets/useStore-CW-x9J-h.js"
	},
	"/assets/_app-gdQ0w3hI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6da5-nZjKA+sMvli8MT1birnDQUCpOYk\"",
		"mtime": "2026-07-18T16:41:48.445Z",
		"size": 28069,
		"path": "../public/assets/_app-gdQ0w3hI.js"
	},
	"/assets/_app.allocations-DFnZ734W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"773-pR6g+SuJTzU8CEIKxkhc2MFmhcs\"",
		"mtime": "2026-07-18T16:41:48.446Z",
		"size": 1907,
		"path": "../public/assets/_app.allocations-DFnZ734W.js"
	},
	"/assets/_app.allocations.timetable.teachers-B2DC9S5R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9c0-97B0AFEunpsu3fQuvVRYLqBpWXM\"",
		"mtime": "2026-07-18T16:41:48.448Z",
		"size": 2496,
		"path": "../public/assets/_app.allocations.timetable.teachers-B2DC9S5R.js"
	},
	"/assets/_app.allocations.timetable.classes-D-IxtJHX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be8-zDPMuV71eqq3gy1cNLzAL12rf9I\"",
		"mtime": "2026-07-18T16:41:48.447Z",
		"size": 3048,
		"path": "../public/assets/_app.allocations.timetable.classes-D-IxtJHX.js"
	},
	"/assets/_app.attendance-52wWEeGq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9a-zUgKXKHCqyCHeAxR6eAS03H5PtI\"",
		"mtime": "2026-07-18T16:41:48.449Z",
		"size": 3226,
		"path": "../public/assets/_app.attendance-52wWEeGq.js"
	},
	"/assets/_app.dashboard.index-FGuinyTW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24df-gVPlBGfwEWGzbKi6wmFDjN4/clo\"",
		"mtime": "2026-07-18T16:41:48.451Z",
		"size": 9439,
		"path": "../public/assets/_app.dashboard.index-FGuinyTW.js"
	},
	"/assets/_app.dashboard._role-BrKg58Ja.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2749-CiVjviE5K9uqdZyf1yhoZCwDT2s\"",
		"mtime": "2026-07-18T16:41:48.451Z",
		"size": 10057,
		"path": "../public/assets/_app.dashboard._role-BrKg58Ja.js"
	},
	"/assets/_app.employees-BazuL9__.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c7f-HrlHqfYIJq5aCOnNhQ8k/0Xpvjw\"",
		"mtime": "2026-07-18T16:41:48.452Z",
		"size": 3199,
		"path": "../public/assets/_app.employees-BazuL9__.js"
	},
	"/assets/_app.employees.new-B6C7kYj-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3712-+uwfApcJVOdhY9+248UAr0Jk6g8\"",
		"mtime": "2026-07-18T16:41:48.453Z",
		"size": 14098,
		"path": "../public/assets/_app.employees.new-B6C7kYj-.js"
	},
	"/assets/_app.fees-CO9QbF59.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1146-w9+3ns0tQogALyBk58i4TuGjHks\"",
		"mtime": "2026-07-18T16:41:48.454Z",
		"size": 4422,
		"path": "../public/assets/_app.fees-CO9QbF59.js"
	},
	"/assets/_app.fees.student._id.admission-CoPxuAlK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22a4-4fAyOWeu//7TFwnCt81Bmxdq780\"",
		"mtime": "2026-07-18T16:41:48.455Z",
		"size": 8868,
		"path": "../public/assets/_app.fees.student._id.admission-CoPxuAlK.js"
	},
	"/assets/_app.module._slug-pcVHik1j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"472-K6E3rSFA8RdiwRWoHXGAS63proU\"",
		"mtime": "2026-07-18T16:41:48.458Z",
		"size": 1138,
		"path": "../public/assets/_app.module._slug-pcVHik1j.js"
	},
	"/assets/_app.master._category-BDeM0-7B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"70c-fSqZyyfSPT2zCf5xH+ziwb6bc9g\"",
		"mtime": "2026-07-18T16:41:48.457Z",
		"size": 1804,
		"path": "../public/assets/_app.master._category-BDeM0-7B.js"
	},
	"/assets/_app.master-DeZOQ1Sn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"875-UJbZEE8jU6y722vFm8vLH2kWoBY\"",
		"mtime": "2026-07-18T16:41:48.456Z",
		"size": 2165,
		"path": "../public/assets/_app.master-DeZOQ1Sn.js"
	},
	"/assets/_app.parents-D3rgr4El.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a12-V1ey29/BPmT1yRg/93F2EQoj1IU\"",
		"mtime": "2026-07-18T16:41:48.460Z",
		"size": 2578,
		"path": "../public/assets/_app.parents-D3rgr4El.js"
	},
	"/assets/_app.parents._id-BrRvvM9r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9e3-b6klnjMy3m/cg5HLKzwdk0gQx2A\"",
		"mtime": "2026-07-18T16:41:48.461Z",
		"size": 2531,
		"path": "../public/assets/_app.parents._id-BrRvvM9r.js"
	},
	"/assets/_app.parents._id-kiu3Cy80.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb-WaNDpFgxBXEVEcjhBEldvPPHSPU\"",
		"mtime": "2026-07-18T16:41:48.462Z",
		"size": 187,
		"path": "../public/assets/_app.parents._id-kiu3Cy80.js"
	},
	"/assets/_app.reports-hw8qyWXV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"72a-oqZlxcC0FzD1Y8fL4NtXn9yUbOo\"",
		"mtime": "2026-07-18T16:41:48.463Z",
		"size": 1834,
		"path": "../public/assets/_app.reports-hw8qyWXV.js"
	},
	"/assets/_app.ptm-CIdyuecg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b94-6oB3l6FZhpJ++qdn4zAfPVuj7/I\"",
		"mtime": "2026-07-18T16:41:48.463Z",
		"size": 2964,
		"path": "../public/assets/_app.ptm-CIdyuecg.js"
	},
	"/assets/_app.students-CPqj3TXw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dcb-PkElk2vA3pTbm53tzXI5e13/cIU\"",
		"mtime": "2026-07-18T16:41:48.464Z",
		"size": 3531,
		"path": "../public/assets/_app.students-CPqj3TXw.js"
	},
	"/assets/_app.students._id-B7AJXUaD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bc-P2FCQYr2nXnJ0yPEkZnawbdn6Lw\"",
		"mtime": "2026-07-18T16:41:48.464Z",
		"size": 188,
		"path": "../public/assets/_app.students._id-B7AJXUaD.js"
	},
	"/assets/_app.students.new-C2ZLaJzw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4220-isIEJGCqO1jg6WxPWqJhiynVdGw\"",
		"mtime": "2026-07-18T16:41:48.465Z",
		"size": 16928,
		"path": "../public/assets/_app.students.new-C2ZLaJzw.js"
	},
	"/assets/_app.teachers-Cvb6Fho0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d08-EvDtCdUWdNafXbo0pdbyfGgD06M\"",
		"mtime": "2026-07-18T16:41:48.467Z",
		"size": 3336,
		"path": "../public/assets/_app.teachers-Cvb6Fho0.js"
	},
	"/assets/_app.students._id-CqZkCXtA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2034-dCfmK1Seup/z7vz5GUtWoguT+GQ\"",
		"mtime": "2026-07-18T16:41:48.465Z",
		"size": 8244,
		"path": "../public/assets/_app.students._id-CqZkCXtA.js"
	},
	"/assets/_app.teachers.new-Cl6g9HNY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"290b-hxMmaKFtkDwvjQarcg/w7cRM4bE\"",
		"mtime": "2026-07-18T16:41:48.469Z",
		"size": 10507,
		"path": "../public/assets/_app.teachers.new-Cl6g9HNY.js"
	},
	"/assets/_app.teachers._id-Bxv-KYBb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bc-tMCXpRlVhkTSmjXBJ9nPX4pBsC4\"",
		"mtime": "2026-07-18T16:41:48.468Z",
		"size": 188,
		"path": "../public/assets/_app.teachers._id-Bxv-KYBb.js"
	},
	"/assets/_auth-DWcC3T57.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d34-aXjCIX8zK+XsNe+UKjbyKelLSUM\"",
		"mtime": "2026-07-18T16:41:48.471Z",
		"size": 3380,
		"path": "../public/assets/_auth-DWcC3T57.js"
	},
	"/assets/_app.teachers._id-Dk7w47PU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d8d-bPd722cdzxqsB1xET5U43fyBYJA\"",
		"mtime": "2026-07-18T16:41:48.469Z",
		"size": 3469,
		"path": "../public/assets/_app.teachers._id-Dk7w47PU.js"
	},
	"/assets/_auth.forgot-password-gYmmAxlv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"79d-0a7gvVBVY0ptvHiLgD6M3KHHG4M\"",
		"mtime": "2026-07-18T16:41:48.471Z",
		"size": 1949,
		"path": "../public/assets/_auth.forgot-password-gYmmAxlv.js"
	},
	"/assets/_auth.reset-password-CFCxRkSk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bab-KvcvN4VplNitNTI53M7PWb1zeLY\"",
		"mtime": "2026-07-18T16:41:48.473Z",
		"size": 2987,
		"path": "../public/assets/_auth.reset-password-CFCxRkSk.js"
	},
	"/assets/_auth.login-DM0w92FU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f485-p88BVIRQpRCtFa1Is+XUkjCSclE\"",
		"mtime": "2026-07-18T16:41:48.472Z",
		"size": 62597,
		"path": "../public/assets/_auth.login-DM0w92FU.js"
	},
	"/assets/_auth.verify-otp-D1rmCWMa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f5b-VCWLfbdYWwYAfyR4j2rOeTwXhwY\"",
		"mtime": "2026-07-18T16:41:48.474Z",
		"size": 12123,
		"path": "../public/assets/_auth.verify-otp-D1rmCWMa.js"
	},
	"/assets/_site-DWM4_VE3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"55de-x5GFkcVOKxbBQxQDlSQNazy6L/Y\"",
		"mtime": "2026-07-18T16:41:48.474Z",
		"size": 21982,
		"path": "../public/assets/_site-DWM4_VE3.js"
	},
	"/assets/_site.about-BDGG_ujf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"731-//gvnDCwzI8M0q+kleLSk/n7dsI\"",
		"mtime": "2026-07-18T16:41:48.475Z",
		"size": 1841,
		"path": "../public/assets/_site.about-BDGG_ujf.js"
	},
	"/assets/_site.academics-DcNoHmkE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"685-4utqnciA3DjZsVbRxJcVq+mxOf8\"",
		"mtime": "2026-07-18T16:41:48.477Z",
		"size": 1669,
		"path": "../public/assets/_site.academics-DcNoHmkE.js"
	},
	"/assets/_site.academics._stage-CD2I09J_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5e1-MjD4eTFAg6281eEnmcvcs/E4VV4\"",
		"mtime": "2026-07-18T16:41:48.478Z",
		"size": 1505,
		"path": "../public/assets/_site.academics._stage-CD2I09J_.js"
	},
	"/assets/_site.achievements-C8SD4w_L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"215-9fjaf6aVOjc7wGfIjg7KdnpAAHI\"",
		"mtime": "2026-07-18T16:41:48.479Z",
		"size": 533,
		"path": "../public/assets/_site.achievements-C8SD4w_L.js"
	},
	"/assets/_site.academics._stage-D_Kh4NAL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"146-6NwwsWu/nTxsDvOSX1uIled0wnY\"",
		"mtime": "2026-07-18T16:41:48.479Z",
		"size": 326,
		"path": "../public/assets/_site.academics._stage-D_Kh4NAL.js"
	},
	"/assets/_site.admissions-CfwoPVDw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dfe-1XCsE8N7Dnrfw4EJ4nYls92aZd0\"",
		"mtime": "2026-07-18T16:41:48.480Z",
		"size": 3582,
		"path": "../public/assets/_site.admissions-CfwoPVDw.js"
	},
	"/assets/_site.admissions.apply-Dbh4yrMS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-8Whjn+z0vLfhfb+v2jp0i2yYeD8\"",
		"mtime": "2026-07-18T16:41:48.480Z",
		"size": 901,
		"path": "../public/assets/_site.admissions.apply-Dbh4yrMS.js"
	},
	"/assets/_site.admissions.eligibility-D_TqxYED.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"386-XbWnmr5OADHHgCwxZs0j9UNxTek\"",
		"mtime": "2026-07-18T16:41:48.481Z",
		"size": 902,
		"path": "../public/assets/_site.admissions.eligibility-D_TqxYED.js"
	},
	"/assets/_site.admissions.fee-structure-BnmNkkDl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"393-5ANjdXLs4oSV1ywHp49o7jHw1Vk\"",
		"mtime": "2026-07-18T16:41:48.484Z",
		"size": 915,
		"path": "../public/assets/_site.admissions.fee-structure-BnmNkkDl.js"
	},
	"/assets/_site.admissions.faq-fcxcWFTM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3df-GFB0//04BMXitZnqwnceafVlYXw\"",
		"mtime": "2026-07-18T16:41:48.483Z",
		"size": 991,
		"path": "../public/assets/_site.admissions.faq-fcxcWFTM.js"
	},
	"/assets/_site.alumni-BO5-KK2R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20e-jgwdt+sxkd2qVMyIKbUyOB7GKXc\"",
		"mtime": "2026-07-18T16:41:48.486Z",
		"size": 526,
		"path": "../public/assets/_site.alumni-BO5-KK2R.js"
	},
	"/assets/_site.admissions.process-edeXM70r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"401-oXmlulgfWv0nBx7fBmwSmZ5Tftw\"",
		"mtime": "2026-07-18T16:41:48.485Z",
		"size": 1025,
		"path": "../public/assets/_site.admissions.process-edeXM70r.js"
	},
	"/assets/_site.campus-life-D3lxg-1T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fc-1xOIuhns/QxClZToFFNaliRlNgE\"",
		"mtime": "2026-07-18T16:41:48.486Z",
		"size": 508,
		"path": "../public/assets/_site.campus-life-D3lxg-1T.js"
	},
	"/assets/_site.careers-J7b_y2-4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-AxaNvU73aG4QxHecnOHmq74k2VA\"",
		"mtime": "2026-07-18T16:41:48.487Z",
		"size": 505,
		"path": "../public/assets/_site.careers-J7b_y2-4.js"
	},
	"/assets/_site.chairman-message-AAjuWbmy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ad-gXmFybdyQVP2LXIjTeXCaVuSg3A\"",
		"mtime": "2026-07-18T16:41:48.488Z",
		"size": 685,
		"path": "../public/assets/_site.chairman-message-AAjuWbmy.js"
	},
	"/assets/_site.circulars-B__sV-e6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-2nu51s0bS819JE/odiX+cF9lC7g\"",
		"mtime": "2026-07-18T16:41:48.489Z",
		"size": 505,
		"path": "../public/assets/_site.circulars-B__sV-e6.js"
	},
	"/assets/_site.clubs-a9GPqPyk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f2-Ii0dtd2AnrzaL9BNNTADygohZ/I\"",
		"mtime": "2026-07-18T16:41:48.490Z",
		"size": 498,
		"path": "../public/assets/_site.clubs-a9GPqPyk.js"
	},
	"/assets/_site.contact-Bhpwx81L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f8-bk+EkSJmKtavSnd8/d/Pgdcg72o\"",
		"mtime": "2026-07-18T16:41:48.491Z",
		"size": 504,
		"path": "../public/assets/_site.contact-Bhpwx81L.js"
	},
	"/assets/_site.creative-arts-DHqd6Xuz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20e-3gnKVpB3BAzaSsF5f873z2BBEzU\"",
		"mtime": "2026-07-18T16:41:48.494Z",
		"size": 526,
		"path": "../public/assets/_site.creative-arts-DHqd6Xuz.js"
	},
	"/assets/_site.correspondent-message-Cc87ZUoA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b2-kckJ192eE4+FjVzgBIq/HIilqK4\"",
		"mtime": "2026-07-18T16:41:48.493Z",
		"size": 690,
		"path": "../public/assets/_site.correspondent-message-Cc87ZUoA.js"
	},
	"/assets/_site.downloads-Dsb9Jynt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-ClNBOXowteDKwsMDZzn0ObVT/VM\"",
		"mtime": "2026-07-18T16:41:48.495Z",
		"size": 505,
		"path": "../public/assets/_site.downloads-Dsb9Jynt.js"
	},
	"/assets/_site.events-CUifOSpq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f1-pS6bfXWc1xSsJqvVSmFN4oUfZfo\"",
		"mtime": "2026-07-18T16:41:48.496Z",
		"size": 497,
		"path": "../public/assets/_site.events-CUifOSpq.js"
	},
	"/assets/_site.facilities-Zj-hPGIK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"209-SLakWbhhZtrReUkTM96NAQ2VaUk\"",
		"mtime": "2026-07-18T16:41:48.497Z",
		"size": 521,
		"path": "../public/assets/_site.facilities-Zj-hPGIK.js"
	},
	"/assets/_site.gallery-DcrmriVE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ed-vqKM4kCj64JIpd8wwqP8UtTbMBk\"",
		"mtime": "2026-07-18T16:41:48.499Z",
		"size": 493,
		"path": "../public/assets/_site.gallery-DcrmriVE.js"
	},
	"/assets/_site.founder-message-I8D3PIoA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"408-RBvDUg41huEo0f3x4q7OlJ78tlE\"",
		"mtime": "2026-07-18T16:41:48.498Z",
		"size": 1032,
		"path": "../public/assets/_site.founder-message-I8D3PIoA.js"
	},
	"/assets/_site.health-counselling-Dyjr58ky.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21c-23XVunCD6NMnB9oJwr2dYPp8jxs\"",
		"mtime": "2026-07-18T16:41:48.500Z",
		"size": 540,
		"path": "../public/assets/_site.health-counselling-Dyjr58ky.js"
	},
	"/assets/_site.history-VH8NbyUP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"584-AGlkf00zyLAkuX3b+pJvS8NU2TI\"",
		"mtime": "2026-07-18T16:41:48.500Z",
		"size": 1412,
		"path": "../public/assets/_site.history-VH8NbyUP.js"
	},
	"/assets/_site.houses-IxZ88XHy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1eb-5nY8/qr/3UBrCNuhfzR5+p/BfK0\"",
		"mtime": "2026-07-18T16:41:48.502Z",
		"size": 491,
		"path": "../public/assets/_site.houses-IxZ88XHy.js"
	},
	"/assets/_site.index-B8oM-6y-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d93-0c0kj5aO1CHVGjMRPvfkvl3hi14\"",
		"mtime": "2026-07-18T16:41:48.503Z",
		"size": 19859,
		"path": "../public/assets/_site.index-B8oM-6y-.js"
	},
	"/assets/_site.hostel-CutOu8Qq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ec-wPqyRUSojHHBq1h7/RW7OonAbyE\"",
		"mtime": "2026-07-18T16:41:48.501Z",
		"size": 492,
		"path": "../public/assets/_site.hostel-CutOu8Qq.js"
	},
	"/assets/_site.infrastructure-CnQzqPGZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20a-CcZuURqU4fx7RAVbiMNxBqouMcc\"",
		"mtime": "2026-07-18T16:41:48.504Z",
		"size": 522,
		"path": "../public/assets/_site.infrastructure-CnQzqPGZ.js"
	},
	"/assets/_site.labs-BZpCx_V7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"208-AhE5SXLVAURk7wSQI9A9IOmdiEk\"",
		"mtime": "2026-07-18T16:41:48.504Z",
		"size": 520,
		"path": "../public/assets/_site.labs-BZpCx_V7.js"
	},
	"/assets/_site.leadership-CxeVtLCD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4aa-kvC561w6RuiZRKv285B5yDM35Nk\"",
		"mtime": "2026-07-18T16:41:48.505Z",
		"size": 1194,
		"path": "../public/assets/_site.leadership-CxeVtLCD.js"
	},
	"/assets/_site.library-HJxt7-oj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"205-Wik5JsRZm1Le+pkG7vIB8JhGX4A\"",
		"mtime": "2026-07-18T16:41:48.506Z",
		"size": 517,
		"path": "../public/assets/_site.library-HJxt7-oj.js"
	},
	"/assets/_site.mandatory-disclosure-CgUXXdAk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21c-jeNM6OmhSldMlm2hfcj00fxZC4s\"",
		"mtime": "2026-07-18T16:41:48.507Z",
		"size": 540,
		"path": "../public/assets/_site.mandatory-disclosure-CgUXXdAk.js"
	},
	"/assets/_site.policies-CwRJGLcp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27f-r2+600gcDRsJEN8fDoy7UNCw8Qo\"",
		"mtime": "2026-07-18T16:41:48.510Z",
		"size": 639,
		"path": "../public/assets/_site.policies-CwRJGLcp.js"
	},
	"/assets/_site.news-D9XMzBPA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e3-X1MrkBMtfmROdqefCRF+HkJVTHM\"",
		"mtime": "2026-07-18T16:41:48.508Z",
		"size": 483,
		"path": "../public/assets/_site.news-D9XMzBPA.js"
	},
	"/assets/_site.policies._policy-Bl2MuUPd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"251-+yni9NYmms4gvX3D7orSK77TS04\"",
		"mtime": "2026-07-18T16:41:48.512Z",
		"size": 593,
		"path": "../public/assets/_site.policies._policy-Bl2MuUPd.js"
	},
	"/assets/_site.principal-message-BYTaELTh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c0-DMo/YpbUOR383NQ0J7JLcR+tF58\"",
		"mtime": "2026-07-18T16:41:48.513Z",
		"size": 704,
		"path": "../public/assets/_site.principal-message-BYTaELTh.js"
	},
	"/assets/_site.privacy-DHNXzWkh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"208-SVR4c9wDHWXsVvzYHe+YlJbs+0s\"",
		"mtime": "2026-07-18T16:41:48.513Z",
		"size": 520,
		"path": "../public/assets/_site.privacy-DHNXzWkh.js"
	},
	"/assets/_site.public-disclosure-KZKju8d7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21e-Z7LIpJQuiEmoI8WWQF3gZaP+G+I\"",
		"mtime": "2026-07-18T16:41:48.514Z",
		"size": 542,
		"path": "../public/assets/_site.public-disclosure-KZKju8d7.js"
	},
	"/assets/_site.sports-BiTCtrgn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f5-iKPmUpMEaA0pI+jbg7WhSfMSSD4\"",
		"mtime": "2026-07-18T16:41:48.515Z",
		"size": 501,
		"path": "../public/assets/_site.sports-BiTCtrgn.js"
	},
	"/assets/_site.student-safety-BszGAaZq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20b-IknNU1fizvTtBeLLs7+OpmOhfv4\"",
		"mtime": "2026-07-18T16:41:48.515Z",
		"size": 523,
		"path": "../public/assets/_site.student-safety-BszGAaZq.js"
	},
	"/assets/_site.terms-CCoRzOsD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"200-InthfdfMJ41SvPWJdi0LvFh0KqQ\"",
		"mtime": "2026-07-18T16:41:48.516Z",
		"size": 512,
		"path": "../public/assets/_site.terms-CCoRzOsD.js"
	},
	"/assets/_site.toppers-BXnQr2Ht.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"204-VMpqENrNKrf8dB1liQcj8Zp1+s0\"",
		"mtime": "2026-07-18T16:41:48.517Z",
		"size": 516,
		"path": "../public/assets/_site.toppers-BXnQr2Ht.js"
	},
	"/assets/_site.transport-DBApFld9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"200-rUa0EY5AlE/IcLbHBtm3fzkyx/k\"",
		"mtime": "2026-07-18T16:41:48.518Z",
		"size": 512,
		"path": "../public/assets/_site.transport-DBApFld9.js"
	},
	"/assets/_site.video-gallery-D4i_z9qx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fb-AuAYnKZxjt3HvpK5kuHjpxSfliw\"",
		"mtime": "2026-07-18T16:41:48.519Z",
		"size": 507,
		"path": "../public/assets/_site.video-gallery-D4i_z9qx.js"
	},
	"/assets/_site.virtual-tour-4gwRK86U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fe-2WE0j7KXoWf0rKORABYNPxulnjE\"",
		"mtime": "2026-07-18T16:41:48.519Z",
		"size": 510,
		"path": "../public/assets/_site.virtual-tour-4gwRK86U.js"
	},
	"/assets/_site.vision-mission-BDfO8OOs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"603-k3t2gTJELOeN30mU8CUGLVMdxwA\"",
		"mtime": "2026-07-18T16:41:48.520Z",
		"size": 1539,
		"path": "../public/assets/_site.vision-mission-BDfO8OOs.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_l6mUMQ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_l6mUMQ
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
