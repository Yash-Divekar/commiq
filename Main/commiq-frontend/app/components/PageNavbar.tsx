"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Home, BarChart3, ShoppingCart, TrendingUp, MessageCircle, Users, Calendar, Settings, ShieldCheck, Activity, AlertTriangle, Lock } from "lucide-react";
import AnimatedEntry from "@/components/AnimatedEntry";

const PageNavbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "home";
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const getTabsConfig = () => {
    // Hide PageNavbar completely on workflow-builder page
    if (pathname?.startsWith("/workflow-builder")) {
      return null;
    }

    if (pathname === "/" || pathname === "/overview") {
      return {
        title: "Overview",
        tabs: [
          { value: "home", label: "Home", icon: Home },
          { value: "metrics", label: "Key Metrics", icon: BarChart3 },
          { value: "trends", label: "Trends", icon: TrendingUp },
          { value: "reports", label: "Reports", icon: Calendar },
        ],
      };
    } else if (pathname === "/retail-insights") {
      return {
        title: "Retail Insights",
        tabs: [
          { value: "home", label: "Home", icon: Home },
          { value: "products", label: "Products", icon: ShoppingCart },
          { value: "sales", label: "Sales", icon: TrendingUp },
          { value: "inventory", label: "Inventory", icon: BarChart3 },
          { value: "analytics", label: "Analytics", icon: BarChart3 },
        ],
      };
    } else if (pathname === "/wholesale") {
      return {
        title: "Wholesale",
        tabs: [
          { value: "home", label: "Home", icon: Home },
          { value: "orders", label: "Orders", icon: ShoppingCart },
          { value: "customers", label: "Customers", icon: Users },
          { value: "pricing", label: "Pricing", icon: TrendingUp },
          { value: "shipments", label: "Shipments", icon: Calendar },
        ],
      };
    } else if (pathname === "/whatsapp-flows") {
      return {
        title: "WhatsApp Flows",
        tabs: [
          { value: "home", label: "Home", icon: Home },
          { value: "campaigns", label: "Campaigns", icon: MessageCircle },
          { value: "templates", label: "Templates", icon: BarChart3 },
          { value: "analytics", label: "Analytics", icon: TrendingUp },
          { value: "settings", label: "Settings", icon: Settings },
        ],
      };
    } else if (pathname === "/system-admin") {
      return {
        title: "System Admin Dashboard",
        tabs: [
          { value: "home", label: "Overview", icon: ShieldCheck },
          { value: "metrics", label: "Platform Metrics", icon: Activity },
          { value: "alerts", label: "Alerts", icon: AlertTriangle },
          { value: "audits", label: "Audit Log", icon: Lock },
        ],
      };
    } else if (pathname === "/system-admin/organizations") {
      return {
        title: "Organizations",
        tabs: [
          { value: "home", label: "All Organizations", icon: Home },
          { value: "pending", label: "Pending Approval", icon: AlertTriangle },
          { value: "create", label: "Create New", icon: Activity },
        ],
      };
    } else if (pathname === "/system-admin/users") {
      return {
        title: "User Management",
        tabs: [
          { value: "home", label: "All Users", icon: Home },
          { value: "admins", label: "Admins", icon: ShieldCheck },
          { value: "pending", label: "Pending Invites", icon: AlertTriangle },
        ],
      };
    } else if (pathname === "/system-admin/roles") {
      return {
        title: "Roles & Permissions",
        tabs: [
          { value: "home", label: "Roles", icon: Home },
          { value: "permissions", label: "Permissions", icon: Lock },
        ],
      };
    } else if (pathname === "/system-admin/subscriptions") {
      return {
        title: "Subscriptions & Plans",
        tabs: [
          { value: "home", label: "Active", icon: Home },
          { value: "plans", label: "Plans", icon: Activity },
          { value: "billing", label: "Billing", icon: TrendingUp },
        ],
      };
    } else if (pathname === "/system-admin/audit-logs") {
      return {
        title: "Audit Logs",
        tabs: [
          { value: "home", label: "All Logs", icon: Home },
          { value: "security", label: "Security Events", icon: Lock },
        ],
      };
    } else if (pathname === "/system-admin/api-keys") {
      return {
        title: "API Keys",
        tabs: [
          { value: "home", label: "Active Keys", icon: Home },
          { value: "create", label: "Generate New", icon: Activity },
        ],
      };
    }

    return {
      title: "Dashboard",
      tabs: [{ value: "home", label: "Home", icon: Home }],
    };
  };

  const config = getTabsConfig();

  const handleTabChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", value);
    router.push(`${pathname}?${params.toString()}`);
  };

  if (!hasMounted) {
    return null;
  }

  // Return null if no config (e.g., workflow-builder page)
  if (!config) {
    return null;
  }

  return (
    <nav className="flex w-full items-start justify-center py-3 md:py-4 lg:py-6 px-2 sm:px-4 md:px-6 lg:px-8 bg-white dark:bg-[#111419] backdrop-blur-sm border-b border-gray-100 dark:border-[#21262d]">
      <div className="w-full">
        <h2 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-2 md:mb-3 lg:mb-4">{config.title}</h2>

        <AnimatedEntry delay={50}>
          <Tabs value={currentTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="w-full flex flex-wrap h-auto p-1 md:p-1.5 gap-1.5 md:gap-2 bg-transparent rounded-lg">
              {config.tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex items-center gap-1 md:gap-2 px-2 sm:px-3 md:px-6 py-1.5 md:py-2 lg:py-3 rounded-lg text-xs sm:text-sm md:text-base data-[state=active]:bg-[#1ed760] data-[state=active]:text-white data-[state=inactive]:text-gray-700 dark:data-[state=inactive]:text-gray-300 data-[state=inactive]:bg-gray-100 dark:data-[state=inactive]:bg-[#1a1f28] hover:bg-gray-200 dark:hover:bg-[#2d333b] dark:data-[state=inactive]:hover:bg-[#2d333b] data-[state=active]:hover:bg-[#1ed760] transition-colors whitespace-nowrap"
                  >
                    <IconComponent className="w-3 md:w-4 h-3 md:h-4 shrink-0" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </AnimatedEntry>
      </div>
    </nav>
  );
};

export default PageNavbar;
