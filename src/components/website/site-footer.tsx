
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  ArrowUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTenant } from "@/lib/tenant-context";

const cols = [
  {
    label: "School",
    links: [
      { label: "About Us", to: "/about" },
      { label: "History", to: "/history" },
      { label: "Vision & Mission", to: "/vision-mission" },
      { label: "Leadership", to: "/leadership" },
    ],
  },
  {
    label: "Academics",
    links: [
      { label: "Balvatika", to: "/academics/balvatika" },
      { label: "Primary", to: "/academics/primary" },
      { label: "Middle School", to: "/academics/middle-school" },
      { label: "High School", to: "/academics/high-school" },
      { label: "Higher Secondary", to: "/academics/higher-secondary" },
    ],
  },
  {
    label: "Quick Links",
    links: [
      { label: "Admissions", to: "/admissions" },
      { label: "Circulars", to: "/circulars" },
      { label: "Downloads", to: "/downloads" },
      { label: "Careers", to: "/careers" },
      { label: "Public Disclosure", to: "/public-disclosure" },
    ],
  },
];

export function SiteFooter() {
  const tenant = useTenant();
  return (
    <footer className="mt-24 border-t border-white/10 bg-sidebar text-sidebar-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <a href="/" className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold">{tenant.name}</div>
                <div className="text-[11px] text-sidebar-foreground/60">
                  {tenant.motto}
                </div>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-sidebar-foreground/70">
              Four decades of nurturing curious minds, confident hearts and
              future-ready leaders — rooted in Indian values, open to the world.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { Icon: Facebook, href: tenant.social.facebook, label: "Facebook" },
                { Icon: Instagram, href: tenant.social.instagram, label: "Instagram" },
                { Icon: Youtube, href: tenant.social.youtube, label: "YouTube" },
                { Icon: Linkedin, href: tenant.social.linkedin, label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-sidebar-foreground/70 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.label}>
              <div className="mb-3 text-sm font-semibold text-white">{col.label}</div>
              <ul className="space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <a
                      href={l.to}
                      className="text-sidebar-foreground/70 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <div className="mb-3 text-sm font-semibold text-white">Contact</div>
            <ul className="space-y-2.5 text-sm text-sidebar-foreground/70">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {tenant.address.line1}, {tenant.address.city},{" "}
                  {tenant.address.state} {tenant.address.pincode}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" /> {tenant.phone}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" /> {tenant.email}
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" /> {tenant.workingHours}
              </li>
            </ul>

            <form
              className="mt-5"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <div className="mb-2 text-xs font-medium text-white">
                Newsletter
              </div>
              <div className="flex gap-2">
                <Input
                  type="email"
                  required
                  placeholder="Your email"
                  className="h-9 border-white/15 bg-white/5 text-sm text-white placeholder:text-sidebar-foreground/50"
                />
                <Button size="sm" type="submit">Subscribe</Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-sidebar-foreground/60 sm:flex-row">
          <div>
            © {new Date().getFullYear()} {tenant.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="hover:text-white">Privacy</a>
            <a href="/terms" className="hover:text-white">Terms</a>
            <a href="/public-disclosure" className="hover:text-white">Disclosure</a>
            <button
              className="flex items-center gap-1 hover:text-white"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Back to top <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
