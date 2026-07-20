import { useState } from "react";
import {
  GraduationCap,
  Phone,
  Mail,
  Search,
  Menu,
  X,
  ChevronDown,
  LogIn,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTenant } from "@/lib/tenant-context";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type MenuItem = { label: string; to: string };
type MenuGroup = { label: string; items: MenuItem[] };
type NavEntry = { label: string; to?: string; groups?: MenuGroup[] };

const nav: NavEntry[] = [
  { label: "Home", to: "/" },
  {
    label: "About",
    groups: [
      {
        label: "Our School",
        items: [
          { label: "About Us", to: "/about" },
          { label: "Our History", to: "/history" },
          { label: "Vision & Mission", to: "/vision-mission" },
          { label: "Leadership Team", to: "/leadership" },
        ],
      },
      {
        label: "Messages",
        items: [
          { label: "Founder", to: "/founder-message" },
          { label: "Chairman", to: "/chairman-message" },
          { label: "Correspondent", to: "/correspondent-message" },
          { label: "Principal", to: "/principal-message" },
        ],
      },
    ],
  },
  {
    label: "Academics",
    groups: [
      {
        label: "Programs",
        items: [
          { label: "Balvatika", to: "/academics/balvatika" },
          { label: "Primary School", to: "/academics/primary" },
          { label: "Middle School", to: "/academics/middle-school" },
          { label: "High School", to: "/academics/high-school" },
          { label: "Higher Secondary", to: "/academics/higher-secondary" },
        ],
      },
      {
        label: "Curriculum",
        items: [
          { label: "Academic Goals", to: "/academics/goals" },
          { label: "Departments", to: "/academics/departments" },
          { label: "Faculty", to: "/academics/faculty" },
          { label: "Co-curricular", to: "/academics/co-curricular" },
        ],
      },
    ],
  },
  {
    label: "Admissions",
    groups: [
      {
        label: "Admissions",
        items: [
          { label: "About Admission", to: "/admissions" },
          { label: "Apply Online", to: "/admissions/apply" },
          { label: "Admission Process", to: "/admissions/process" },
          { label: "Eligibility", to: "/admissions/eligibility" },
          { label: "Fee Structure", to: "/admissions/fee-structure" },
          { label: "FAQ", to: "/admissions/faq" },
        ],
      },
    ],
  },
  {
    label: "Campus",
    groups: [
      {
        label: "Facilities",
        items: [
          { label: "Facilities", to: "/facilities" },
          { label: "Laboratories", to: "/labs" },
          { label: "Library", to: "/library" },
          { label: "Sports", to: "/sports" },
          { label: "Transport", to: "/transport" },
        ],
      },
      {
        label: "Life @ School",
        items: [
          { label: "Campus Life", to: "/campus-life" },
          { label: "Houses", to: "/houses" },
          { label: "Clubs", to: "/clubs" },
          { label: "Creative Arts", to: "/creative-arts" },
          { label: "Health & Counselling", to: "/health-counselling" },
        ],
      },
    ],
  },
  {
    label: "Information",
    groups: [
      {
        label: "Latest",
        items: [
          { label: "News", to: "/news" },
          { label: "Events", to: "/events" },
          { label: "Achievements", to: "/achievements" },
          { label: "Toppers", to: "/toppers" },
        ],
      },
      {
        label: "Resources",
        items: [
          { label: "Gallery", to: "/gallery" },
          { label: "Circulars", to: "/circulars" },
          { label: "Downloads", to: "/downloads" },
          { label: "Alumni", to: "/alumni" },
          { label: "Careers", to: "/careers" },
        ],
      },
    ],
  },
  { label: "Contact", to: "/contact" },
];

/**
 * Public site header — split into two independent, non-overlapping layers:
 *   1. UtilityBanner  (slim, ~30px, small font — info only, does NOT affect navbar height)
 *   2. MainNavbar     (~68px, logo + centred nav + CTAs)
 *
 * The hero layer lives outside this component and begins directly under the navbar.
 */
export function SiteHeader() {
  return (
    <div className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <UtilityBanner />
      <MainNavbar />
    </div>
  );
}

// ---------- Layer 1: Utility banner ----------
function UtilityBanner() {
  const tenant = useTenant();
  return (
    <div className="border-b border-border/60 bg-muted/50 text-[11px] leading-none text-muted-foreground">
      <div className="mx-auto flex h-8 max-w-[1440px] items-center gap-3 px-4 sm:px-6">
        <span className="flex min-w-0 items-center gap-1.5 text-primary">
          <span className="hidden h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-primary sm:inline-block" />
          <span className="truncate font-semibold uppercase tracking-wider">
            {tenant.admissionStatus}
          </span>
        </span>
        <div className="ml-auto hidden items-center gap-4 md:flex">
          <a className="flex items-center gap-1.5 hover:text-foreground" href={`tel:${tenant.phone}`}>
            <Phone className="h-3 w-3 shrink-0" />
            <span className="hidden lg:inline">{tenant.phone}</span>
            <span className="lg:hidden">Call</span>
          </a>
          <a className="flex items-center gap-1.5 hover:text-foreground" href={`mailto:${tenant.email}`}>
            <Mail className="h-3 w-3 shrink-0" />
            <span className="hidden lg:inline">{tenant.email}</span>
            <span className="lg:hidden">Email</span>
          </a>
          <span className="h-3 w-px bg-border" />
          <a href="/login" className="flex items-center gap-1 hover:text-foreground">
            <Users className="h-3 w-3" /> Parent Login
          </a>
          <a href="/login" className="flex items-center gap-1 hover:text-foreground">
            <UserRound className="h-3 w-3" /> Staff Login
          </a>
        </div>
        <a href="/login" className="ml-auto md:hidden hover:text-foreground">
          Portal Login
        </a>
      </div>
    </div>
  );
}

// ---------- Layer 2: Main navbar ----------
function MainNavbar() {
  const tenant = useTenant();
  return (
    <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-4 px-4 sm:px-6">
      {/* Logo block */}
      <a href="/" className="flex min-w-0 shrink-0 items-center gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div className="hidden min-w-0 flex-col leading-tight sm:flex">
          <span className="truncate text-sm font-bold tracking-tight text-foreground">
            {tenant.name}
          </span>
          <span className="truncate text-[11px] text-muted-foreground">
            {tenant.affiliation}
          </span>
        </div>
      </a>

      {/* Centred nav */}
      <nav className="mx-auto hidden items-center gap-0.5 lg:flex">
        {nav.map((item) =>
          item.groups ? (
            <MegaMenu key={item.label} entry={item} />
          ) : (
            <a
              key={item.label}
              href={item.to!}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
            >
              {item.label}
            </a>
          ),
        )}
      </nav>

      {/* CTAs */}
      <div className="ml-auto flex shrink-0 items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Search" className="hidden h-9 w-9 sm:inline-flex">
          <Search className="h-4 w-4" />
        </Button>
        <Button asChild variant="outline" size="sm" className="hidden h-9 md:inline-flex">
          <a href="/login">
            <LogIn className="h-4 w-4" /> ERP Login
          </a>
        </Button>
        <Button asChild size="sm" className="hidden h-9 md:inline-flex">
          <a href="/admissions/apply">Apply Now</a>
        </Button>
        <MobileNav />
      </div>
    </div>
  );
}

function MegaMenu({ entry }: { entry: NavEntry }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-accent hover:text-foreground"
        aria-expanded={open}
      >
        {entry.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 min-w-[520px] -translate-x-1/2 pt-2">
          <div className="grid grid-cols-2 gap-6 rounded-xl border border-border bg-popover p-6 shadow-lg">
            {entry.groups!.map((group) => (
              <div key={group.label}>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.label}
                </div>
                <ul className="space-y-1">
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <a
                        href={item.to}
                        className="block rounded-md px-2 py-1.5 text-sm text-foreground/80 hover:bg-accent hover:text-foreground"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  const tenant = useTenant();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="h-9 w-9 lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm p-0">
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <SheetDescription className="sr-only">Explore sections of {tenant.name}</SheetDescription>
        <div className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
              <GraduationCap className="h-4 w-4" />
            </div>
            <span className="text-sm font-semibold">{tenant.shortName}</span>
          </div>
          <Button variant="ghost" size="icon" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto p-2">
          <Accordion type="multiple" className="w-full">
            {nav.map((item) =>
              item.groups ? (
                <AccordionItem key={item.label} value={item.label} className="border-b-0">
                  <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-medium hover:no-underline">
                    {item.label}
                  </AccordionTrigger>
                  <AccordionContent className="pb-1">
                    <div className="space-y-3 pl-3">
                      {item.groups.map((g) => (
                        <div key={g.label}>
                          <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {g.label}
                          </div>
                          <ul>
                            {g.items.map((sub) => (
                              <li key={sub.to}>
                                <a
                                  href={sub.to}
                                  onClick={() => setOpen(false)}
                                  className="block rounded-md px-2 py-1.5 text-sm text-foreground/80 hover:bg-accent"
                                >
                                  {sub.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <a
                  key={item.label}
                  href={item.to!}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
                >
                  {item.label}
                </a>
              ),
            )}
          </Accordion>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t p-4">
          <Button asChild variant="outline" onClick={() => setOpen(false)}>
            <a href="/login">ERP Login</a>
          </Button>
          <Button asChild onClick={() => setOpen(false)}>
            <a href="/admissions/apply">Apply Now</a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
