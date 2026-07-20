import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  UserSquare2,
  GraduationCap,
  Briefcase,
  CalendarCheck,
  Receipt,
  Sparkles,
  Database,
  Workflow,
  CalendarDays,
  BookOpen,
  ClipboardList,
  MessageSquare,
  BarChart3,
  ShieldCheck,
  Settings,
  Building2,
  Library as LibraryIcon,
  Bus,
  Boxes,
  HeartPulse,
  Bell,
  FileText,
  Wallet,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { productConfig } from "@/config/product";
import { useTenant } from "@/lib/tenant-context";

type NavItem = { title: string; url: string; icon: React.ComponentType<{ className?: string }> };
type NavSection = { label: string; items: NavItem[] };

const sections: NavSection[] = [
  {
    label: "Main",
    items: [
      { title: "Command Center", url: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Master Data",
    items: [
      { title: "Master Hub", url: "/master", icon: Database },
      { title: "Organization", url: "/master/organization", icon: Building2 },
      { title: "Academic Setup", url: "/master/academic", icon: BookOpen },
    ],
  },
  {
    label: "People",
    items: [
      { title: "Students", url: "/students", icon: Users },
      { title: "Parents", url: "/parents", icon: UserSquare2 },
      { title: "Teachers", url: "/teachers", icon: GraduationCap },
      { title: "Employees", url: "/employees", icon: Briefcase },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Allocations", url: "/allocations", icon: Workflow },
      { title: "Attendance", url: "/attendance", icon: CalendarCheck },
      { title: "Timetable", url: "/allocations/timetable", icon: CalendarDays },
      { title: "PTM", url: "/ptm", icon: MessageSquare },
    ],
  },
  {
    label: "Academic",
    items: [
      { title: "Academics", url: "/module/academics", icon: BookOpen },
      { title: "Exams & Results", url: "/module/exams", icon: ClipboardList },
      { title: "LMS", url: "/module/lms", icon: Sparkles },
    ],
  },
  {
    label: "Admissions & CRM",
    items: [
      { title: "Admission CRM", url: "/module/crm", icon: Sparkles },
    ],
  },
  {
    label: "Finance",
    items: [
      { title: "Fees", url: "/fees", icon: Receipt },
      { title: "Accounts", url: "/module/accounts", icon: Wallet },
      { title: "Payroll", url: "/module/payroll", icon: Wallet },
    ],
  },
  {
    label: "HR & Compliance",
    items: [
      { title: "HRMS", url: "/module/hrms", icon: Briefcase },
      { title: "Approvals", url: "/module/approvals", icon: ShieldCheck },
      { title: "Audit & Security", url: "/module/audit", icon: ShieldCheck },
    ],
  },
  {
    label: "Facilities",
    items: [
      { title: "Library", url: "/module/library", icon: LibraryIcon },
      { title: "Transport", url: "/module/transport", icon: Bus },
      { title: "Hostel", url: "/module/hostel", icon: Building2 },
      { title: "Inventory", url: "/module/inventory", icon: Boxes },
      { title: "Medical", url: "/module/medical", icon: HeartPulse },
    ],
  },
  {
    label: "Engagement",
    items: [
      { title: "Communication", url: "/module/communication", icon: Bell },
      { title: "Complaints", url: "/module/complaints", icon: MessageSquare },
      { title: "Visitors", url: "/module/visitors", icon: Users },
      { title: "Documents", url: "/module/documents", icon: FileText },
      { title: "Certificates", url: "/module/certificates", icon: FileText },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Report Center", url: "/reports", icon: BarChart3 },
      { title: "Settings", url: "/module/settings", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const tenant = useTenant();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
              {productConfig.name}
            </span>
            <span className="text-[11px] text-sidebar-foreground/60">
              {tenant.shortName} · AY {tenant.academicYear}
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {sections.map((section) => (
          <SidebarGroup key={section.label}>
            <SidebarGroupLabel>{section.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const active =
                    pathname === item.url || pathname.startsWith(item.url + "/");
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
                        <Link to={item.url}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
