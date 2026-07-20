import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { a as Trigger2, i as Root2, n as Header, r as Item, t as Content2, v as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { n as useTenant } from "./_ssr/tenant-context-DpM-ZCBk.mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { t as Button } from "./_ssr/button-PJVP9td7.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { A as Megaphone, Et as ArrowUp, H as Instagram, K as GraduationCap, M as Mail, P as LogIn, R as Linkedin, T as Phone, Y as Facebook, et as Clock, j as MapPin, k as Menu, n as Youtube, o as Users, r as X, s as UserRound, ut as ChevronDown, y as Search } from "./_libs/lucide-react.mjs";
import { a as SheetTitle, n as SheetContent, o as SheetTrigger, r as SheetDescription, t as Sheet } from "./_ssr/sheet-C1vjnj_d.mjs";
import { f as Outlet } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as announcements } from "./_ssr/website-AcVUrjD-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_site-CkFVRnb9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Accordion = Root2;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Trigger2, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = Trigger2.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = Content2.displayName;
var nav = [
	{
		label: "Home",
		to: "/"
	},
	{
		label: "About",
		groups: [{
			label: "Our School",
			items: [
				{
					label: "About Us",
					to: "/about"
				},
				{
					label: "Our History",
					to: "/history"
				},
				{
					label: "Vision & Mission",
					to: "/vision-mission"
				},
				{
					label: "Leadership Team",
					to: "/leadership"
				}
			]
		}, {
			label: "Messages",
			items: [
				{
					label: "Founder",
					to: "/founder-message"
				},
				{
					label: "Chairman",
					to: "/chairman-message"
				},
				{
					label: "Correspondent",
					to: "/correspondent-message"
				},
				{
					label: "Principal",
					to: "/principal-message"
				}
			]
		}]
	},
	{
		label: "Academics",
		groups: [{
			label: "Programs",
			items: [
				{
					label: "Balvatika",
					to: "/academics/balvatika"
				},
				{
					label: "Primary School",
					to: "/academics/primary"
				},
				{
					label: "Middle School",
					to: "/academics/middle-school"
				},
				{
					label: "High School",
					to: "/academics/high-school"
				},
				{
					label: "Higher Secondary",
					to: "/academics/higher-secondary"
				}
			]
		}, {
			label: "Curriculum",
			items: [
				{
					label: "Academic Goals",
					to: "/academics/goals"
				},
				{
					label: "Departments",
					to: "/academics/departments"
				},
				{
					label: "Faculty",
					to: "/academics/faculty"
				},
				{
					label: "Co-curricular",
					to: "/academics/co-curricular"
				}
			]
		}]
	},
	{
		label: "Admissions",
		groups: [{
			label: "Admissions",
			items: [
				{
					label: "About Admission",
					to: "/admissions"
				},
				{
					label: "Apply Online",
					to: "/admissions/apply"
				},
				{
					label: "Admission Process",
					to: "/admissions/process"
				},
				{
					label: "Eligibility",
					to: "/admissions/eligibility"
				},
				{
					label: "Fee Structure",
					to: "/admissions/fee-structure"
				},
				{
					label: "FAQ",
					to: "/admissions/faq"
				}
			]
		}]
	},
	{
		label: "Campus",
		groups: [{
			label: "Facilities",
			items: [
				{
					label: "Facilities",
					to: "/facilities"
				},
				{
					label: "Laboratories",
					to: "/labs"
				},
				{
					label: "Library",
					to: "/library"
				},
				{
					label: "Sports",
					to: "/sports"
				},
				{
					label: "Transport",
					to: "/transport"
				}
			]
		}, {
			label: "Life @ School",
			items: [
				{
					label: "Campus Life",
					to: "/campus-life"
				},
				{
					label: "Houses",
					to: "/houses"
				},
				{
					label: "Clubs",
					to: "/clubs"
				},
				{
					label: "Creative Arts",
					to: "/creative-arts"
				},
				{
					label: "Health & Counselling",
					to: "/health-counselling"
				}
			]
		}]
	},
	{
		label: "Information",
		groups: [{
			label: "Latest",
			items: [
				{
					label: "News",
					to: "/news"
				},
				{
					label: "Events",
					to: "/events"
				},
				{
					label: "Achievements",
					to: "/achievements"
				},
				{
					label: "Toppers",
					to: "/toppers"
				}
			]
		}, {
			label: "Resources",
			items: [
				{
					label: "Gallery",
					to: "/gallery"
				},
				{
					label: "Circulars",
					to: "/circulars"
				},
				{
					label: "Downloads",
					to: "/downloads"
				},
				{
					label: "Alumni",
					to: "/alumni"
				},
				{
					label: "Careers",
					to: "/careers"
				}
			]
		}]
	},
	{
		label: "Contact",
		to: "/contact"
	}
];
/**
* Public site header — split into two independent, non-overlapping layers:
*   1. UtilityBanner  (slim, ~30px, small font — info only, does NOT affect navbar height)
*   2. MainNavbar     (~68px, logo + centred nav + CTAs)
*
* The hero layer lives outside this component and begins directly under the navbar.
*/
function SiteHeader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtilityBanner, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MainNavbar, {})]
	});
}
function UtilityBanner() {
	const tenant = useTenant();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-b border-border/60 bg-muted/50 text-[11px] leading-none text-muted-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-8 max-w-[1440px] items-center gap-3 px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex min-w-0 items-center gap-1.5 text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-primary sm:inline-block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate font-semibold uppercase tracking-wider",
						children: tenant.admissionStatus
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto hidden items-center gap-4 md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "flex items-center gap-1.5 hover:text-foreground",
							href: `tel:${tenant.phone}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3 w-3 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden lg:inline",
									children: tenant.phone
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "lg:hidden",
									children: "Call"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "flex items-center gap-1.5 hover:text-foreground",
							href: `mailto:${tenant.email}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3 w-3 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden lg:inline",
									children: tenant.email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "lg:hidden",
									children: "Email"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-px bg-border" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/login",
							className: "flex items-center gap-1 hover:text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-3 w-3" }), " Parent Login"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/login",
							className: "flex items-center gap-1 hover:text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-3 w-3" }), " Staff Login"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/login",
					className: "ml-auto md:hidden hover:text-foreground",
					children: "Portal Login"
				})
			]
		})
	});
}
function MainNavbar() {
	const tenant = useTenant();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex h-[68px] max-w-[1440px] items-center gap-4 px-4 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "/",
				className: "flex min-w-0 shrink-0 items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden min-w-0 flex-col leading-tight sm:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate text-sm font-bold tracking-tight text-foreground",
						children: tenant.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate text-[11px] text-muted-foreground",
						children: tenant.affiliation
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "mx-auto hidden items-center gap-0.5 lg:flex",
				children: nav.map((item) => item.groups ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MegaMenu, { entry: item }, item.label) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: item.to,
					className: "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground",
					children: item.label
				}, item.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ml-auto flex shrink-0 items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Search",
						className: "hidden h-9 w-9 sm:inline-flex",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "hidden h-9 md:inline-flex",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/login",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "h-4 w-4" }), " ERP Login"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						className: "hidden h-9 md:inline-flex",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/admissions/apply",
							children: "Apply Now"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileNav, {})
				]
			})
		]
	});
}
function MegaMenu({ entry }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		onMouseEnter: () => setOpen(true),
		onMouseLeave: () => setOpen(false),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-accent hover:text-foreground",
			"aria-expanded": open,
			children: [entry.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("h-3.5 w-3.5 transition-transform", open && "rotate-180") })]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute left-1/2 top-full z-50 min-w-[520px] -translate-x-1/2 pt-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-6 rounded-xl border border-border bg-popover p-6 shadow-lg",
				children: entry.groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
					children: group.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1",
					children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.to,
						className: "block rounded-md px-2 py-1.5 text-sm text-foreground/80 hover:bg-accent hover:text-foreground",
						children: item.label
					}) }, item.to))
				})] }, group.label))
			})
		})]
	});
}
function MobileNav() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const tenant = useTenant();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				"aria-label": "Open menu",
				className: "h-9 w-9 lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			side: "right",
			className: "w-full max-w-sm p-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					className: "sr-only",
					children: "Site navigation"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, {
					className: "sr-only",
					children: ["Explore sections of ", tenant.name]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold",
							children: tenant.shortName
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Close menu",
						onClick: () => setOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-[calc(100dvh-8rem)] overflow-y-auto p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
						type: "multiple",
						className: "w-full",
						children: nav.map((item) => item.groups ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
							value: item.label,
							className: "border-b-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
								className: "rounded-md px-3 py-2 text-sm font-medium hover:no-underline",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
								className: "pb-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3 pl-3",
									children: item.groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
										children: g.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: g.items.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: sub.to,
										onClick: () => setOpen(false),
										className: "block rounded-md px-2 py-1.5 text-sm text-foreground/80 hover:bg-accent",
										children: sub.label
									}) }, sub.to)) })] }, g.label))
								})
							})]
						}, item.label) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.to,
							onClick: () => setOpen(false),
							className: "block rounded-md px-3 py-2 text-sm font-medium hover:bg-accent",
							children: item.label
						}, item.label))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 border-t p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						onClick: () => setOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/login",
							children: "ERP Login"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						onClick: () => setOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/admissions/apply",
							children: "Apply Now"
						})
					})]
				})
			]
		})]
	});
}
var cols = [
	{
		label: "School",
		links: [
			{
				label: "About Us",
				to: "/about"
			},
			{
				label: "History",
				to: "/history"
			},
			{
				label: "Vision & Mission",
				to: "/vision-mission"
			},
			{
				label: "Leadership",
				to: "/leadership"
			}
		]
	},
	{
		label: "Academics",
		links: [
			{
				label: "Balvatika",
				to: "/academics/balvatika"
			},
			{
				label: "Primary",
				to: "/academics/primary"
			},
			{
				label: "Middle School",
				to: "/academics/middle-school"
			},
			{
				label: "High School",
				to: "/academics/high-school"
			},
			{
				label: "Higher Secondary",
				to: "/academics/higher-secondary"
			}
		]
	},
	{
		label: "Quick Links",
		links: [
			{
				label: "Admissions",
				to: "/admissions"
			},
			{
				label: "Circulars",
				to: "/circulars"
			},
			{
				label: "Downloads",
				to: "/downloads"
			},
			{
				label: "Careers",
				to: "/careers"
			},
			{
				label: "Public Disclosure",
				to: "/public-disclosure"
			}
		]
	}
];
function SiteFooter() {
	const tenant = useTenant();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-24 border-t border-white/10 bg-sidebar text-sidebar-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-4 py-14",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/",
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-bold",
								children: tenant.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-sidebar-foreground/60",
								children: tenant.motto
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-sidebar-foreground/70",
							children: "Four decades of nurturing curious minds, confident hearts and future-ready leaders — rooted in Indian values, open to the world."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 flex gap-2",
							children: [
								{
									Icon: Facebook,
									href: tenant.social.facebook,
									label: "Facebook"
								},
								{
									Icon: Instagram,
									href: tenant.social.instagram,
									label: "Instagram"
								},
								{
									Icon: Youtube,
									href: tenant.social.youtube,
									label: "YouTube"
								},
								{
									Icon: Linkedin,
									href: tenant.social.linkedin,
									label: "LinkedIn"
								}
							].map(({ Icon, href, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href,
								target: "_blank",
								rel: "noreferrer",
								"aria-label": label,
								className: "grid h-9 w-9 place-items-center rounded-md border border-white/10 text-sidebar-foreground/70 transition-colors hover:bg-white/5 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
							}, label))
						})
					] }),
					cols.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-3 text-sm font-semibold text-white",
						children: col.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2 text-sm",
						children: col.links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: l.to,
							className: "text-sidebar-foreground/70 transition-colors hover:text-white",
							children: l.label
						}) }, l.to))
					})] }, col.label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 text-sm font-semibold text-white",
							children: "Contact"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2.5 text-sm text-sidebar-foreground/70",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										tenant.address.line1,
										", ",
										tenant.address.city,
										",",
										" ",
										tenant.address.state,
										" ",
										tenant.address.pincode
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 shrink-0" }),
										" ",
										tenant.phone
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4 shrink-0" }),
										" ",
										tenant.email
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 shrink-0" }),
										" ",
										tenant.workingHours
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-5",
							onSubmit: (e) => {
								e.preventDefault();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-2 text-xs font-medium text-white",
								children: "Newsletter"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "email",
									required: true,
									placeholder: "Your email",
									className: "h-9 border-white/15 bg-white/5 text-sm text-white placeholder:text-sidebar-foreground/50"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									type: "submit",
									children: "Subscribe"
								})]
							})]
						})
					] })
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-white/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-sidebar-foreground/60 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" ",
					tenant.name,
					". All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/privacy",
							className: "hover:text-white",
							children: "Privacy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/terms",
							className: "hover:text-white",
							children: "Terms"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/public-disclosure",
							className: "hover:text-white",
							children: "Disclosure"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "flex items-center gap-1 hover:text-white",
							onClick: () => window.scrollTo({
								top: 0,
								behavior: "smooth"
							}),
							children: ["Back to top ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-3 w-3" })]
						})
					]
				})]
			})
		})]
	});
}
function AnnouncementBar() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden border-b border-primary/20 bg-primary text-primary-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex shrink-0 items-center gap-1.5 font-semibold uppercase tracking-wider",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3.5 w-3.5" }), "Latest"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative flex-1 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-12 whitespace-nowrap animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:whitespace-normal",
					children: [...announcements, ...announcements].map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "opacity-90",
						children: ["• ", a]
					}, i))
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }` })]
	});
}
function SiteLayout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnnouncementBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { SiteLayout as component };
