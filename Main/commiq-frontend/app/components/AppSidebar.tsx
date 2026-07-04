"use client"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import {
  BarChart3,
  ShoppingBag,
  Building2,
  Workflow,
  ChevronDown,
  Settings,
  ShieldCheck,
  Users,
  Building,
  UserCog,
  ScrollText,
  CreditCard,
  FileKey,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useMemo, useState } from "react"
import AnimatedEntry from "@/components/AnimatedEntry";
import { useAccessControl } from "@/app/providers/AccessProvider"
import { isRuleSatisfied, type AccessRule } from "@/lib/auth/access-rules"

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  iconColor: string;
  access?: AccessRule;
};

// Navigation for regular org users (not system admins)
const ORG_USER_NAV: NavItem[] = [
  {
    href: "/overview",
    label: "Overview",
    icon: BarChart3,
    iconColor: "text-[#1ed760]",
    access: {
      features: ["overview", "o:organization"],
      permissions: ["dashboard:overview:view", "overview:view", "overview:read"],
    },
  },
  {
    href: "/retail-insights",
    label: "Retail Insights",
    icon: ShoppingBag,
    iconColor: "text-[#1ed760]",
    access: {
      features: ["retail-insights", "retail"],
      permissions: ["retail:view", "retail-insights:view"],
    },
  },
  {
    href: "/wholesale",
    label: "Wholesale",
    icon: Building2,
    iconColor: "text-[#1ed760]",
    access: {
      features: ["wholesale"],
      permissions: ["wholesale:view", "wholesale:read"],
    },
  },
  {
    href: "/whatsapp-flows",
    label: "WhatsApp Flows",
    icon: Workflow,
    iconColor: "text-[#1ed760]",
    access: {
      features: ["whatsapp-flows", "whatsapp"],
      permissions: ["whatsapp:view", "whatsapp:flows:view"],
    },
  },
];

// Navigation for system admins only
const SYSTEM_ADMIN_NAV: NavItem[] = [
  {
    href: "/system-admin",
    label: "Dashboard",
    icon: ShieldCheck,
    iconColor: "text-[#1ed760]",
  },
  {
    href: "/system-admin/organizations",
    label: "Organizations",
    icon: Building,
    iconColor: "text-[#1ed760]",
  },
  {
    href: "/system-admin/users",
    label: "Users",
    icon: Users,
    iconColor: "text-[#1ed760]",
  },
  {
    href: "/system-admin/roles",
    label: "Roles & Permissions",
    icon: UserCog,
    iconColor: "text-[#1ed760]",
  },
  {
    href: "/system-admin/subscriptions",
    label: "Subscriptions",
    icon: CreditCard,
    iconColor: "text-[#1ed760]",
  },
  {
    href: "/system-admin/audit-logs",
    label: "Audit Logs",
    icon: ScrollText,
    iconColor: "text-[#1ed760]",
  },
  {
    href: "/system-admin/api-keys",
    label: "API Keys",
    icon: FileKey,
    iconColor: "text-[#1ed760]",
  },
];

const SETTINGS_RULE: AccessRule = {
  roles: ["admin", "superadmin"],
  permissions: ["settings:manage", "dashboard:settings:manage"],
  features: ["settings"],
};

export function AppSidebar() {
  const pathname = usePathname()
  const [isExpanded, setIsExpanded] = useState(true)
  const access = useAccessControl()
  const normalizedPath = pathname === "/" ? "/overview" : pathname

  // Check if user is a system admin
  const isSystemAdmin = access.hasRole(["system_admin", "superadmin"]);

  // Use different nav based on role
  const navItems = useMemo(() => {
    if (isSystemAdmin) {
      return SYSTEM_ADMIN_NAV;
    }
    return ORG_USER_NAV.filter((item) => isRuleSatisfied(item.access, access));
  }, [access, isSystemAdmin]);

  const isActive = (href: string) => {
    if (href === "/system-admin") {
      return normalizedPath === "/system-admin";
    }
    return normalizedPath === href || normalizedPath.startsWith(href + "/");
  };

  const isSettingsActive = normalizedPath === "/settings"
  const isSettingsAllowed = !isSystemAdmin && isRuleSatisfied(SETTINGS_RULE, access)

  return (
    <Sidebar className="bg-white dark:bg-[#111419] backdrop-blur-sm border-r border-gray-100 dark:border-[#21262d]">
      {/* Header: logo + app name */}
      <SidebarHeader className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#1ed760]/10">
            <BarChart3 className="w-6 h-6 text-[#1ed760]" />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900 dark:text-white">CommIQ</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Analytics</div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 pt-2 pb-4 flex-1">
        <SidebarGroup>
          <SidebarGroupLabel asChild>
            <Button
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full px-3 py-1 inline-flex items-center gap-2 text-xs font-semibold rounded-full bg-[#ecfdf6] dark:bg-[#1a3a3a] text-[#065f46] dark:text-[#5fb878] shadow-sm hover:bg-[#dffdf1] dark:hover:bg-[#243f3f] transition-colors"
              aria-expanded={isExpanded ? "true" : "false"}
              aria-label="Toggle navigation menu"
            >
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Navigation</span>
              <ChevronDown className={`w-4 h-4 ml-auto transition-transform ${isExpanded ? "rotate-0" : "-rotate-90"}`} />
            </Button>
          </SidebarGroupLabel>
          {isExpanded && (
            <SidebarGroupContent>
              <AnimatedEntry delay={80}>
                <div className="rounded-xl bg-white/60 dark:bg-[#1a1f28]/60 ring-1 ring-white/60 dark:ring-[#21262d]/60 p-2">
                  {navItems.length ? (
                    <SidebarMenu>
                      {navItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                          <SidebarMenuButton
                            asChild
                            className={`text-gray-800 dark:text-gray-200 px-3 py-2 rounded-lg transition-colors ${
                              isActive(item.href)
                                ? "bg-[#1ed760] text-white"
                                : "dark:hover:bg-[#2d333b] hover:bg-[#f0fff6]"
                            }`}
                            aria-label={item.label}
                          >
                            <Link href={item.href} className="flex items-center gap-3">
                              <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                              <span className="truncate">{item.label}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  ) : (
                    <div className="text-sm text-gray-500 dark:text-gray-400 px-3 py-4 text-center">
                      {access.isReady ? "No dashboard modules assigned to your role yet." : "Loading modules based on your role..."}
                    </div>
                  )}
                </div>
              </AnimatedEntry>
            </SidebarGroupContent>
          )}
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-4 pb-4">
        {isSettingsAllowed ? (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                className={`text-gray-800 dark:text-gray-200 px-3 py-2 rounded-lg transition-colors w-full justify-start ${
                  isSettingsActive
                    ? "bg-[#1ed760] text-white"
                    : "dark:hover:bg-[#2d333b] hover:bg-[#f0fff6]"
                }`}
                aria-label="Settings"
              >
                <Link href="/settings" className="flex items-center gap-3">
                  <Settings className={`w-5 h-5 ${isSettingsActive ? "text-white" : "text-[#1ed760]"}`} />
                  <span className="truncate">Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        ) : (
          <div className="text-xs text-gray-500 dark:text-gray-400 px-2 py-2">
            Settings unavailable for your role.
          </div>
        )}
        <div className="text-xs text-gray-500 dark:text-gray-400 px-2 mt-2">v1.0.0</div>
      </SidebarFooter>
    </Sidebar>
  )
}
