"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { ChevronRight } from "lucide-react";

const OVERVIEW_TAB_LABELS: Record<string, string> = {
  metrics: "Key Metrics",
  trends: "Trends",
  reports: "Reports",
};

const RETAIL_TAB_LABELS: Record<string, string> = {
  products: "Products",
  sales: "Sales",
  inventory: "Inventory",
  analytics: "Analytics",
};

const WHOLESALE_TAB_LABELS: Record<string, string> = {
  orders: "Orders",
  customers: "Customers",
  pricing: "Pricing",
  shipments: "Shipments",
};

const WHATSAPP_TAB_LABELS: Record<string, string> = {
  campaigns: "Campaigns",
  templates: "Templates",
  analytics: "Analytics",
  settings: "Settings",
};

const ORGANIZATION_TAB_LABELS: Record<string, string> = {
  overview: "Overview",
  users: "Users",
  roles: "Roles & Permissions",
  subscription: "Subscription & Plans",
  audit: "Audit Logs",
  billing: "Billing Info",
};

const SYSTEM_ADMIN_SECTION_LABELS: Record<string, string> = {
  overview: "Overview",
  settings: "Settings",
  "system-admin": "System Admin",
  organizations: "Organizations",
  "retail-insights": "Retail Insights",
  "whatsapp-flows": "WhatsApp Flows",
};

const formatSegmentLabel = (value: string) =>
  value
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const Breadcrumbs: React.FC = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const organizationName = searchParams.get("orgName");

  const items = useMemo(() => {
    // Hide breadcrumbs on workflow-builder page
    if (pathname?.startsWith("/workflow-builder")) {
      return [];
    }

    const segments = pathname.split("/").filter(Boolean);
    const crumbs: { label: string; href: string | null }[] = [
      { label: "Dashboard", href: "/overview" },
    ];

    const addTabCrumb = (labels: Record<string, string>, defaultTab = "home") => {
      if (!tabParam || tabParam === defaultTab) return;
      crumbs.push({ label: labels[tabParam] || formatSegmentLabel(tabParam), href: null });
    };

    if (segments.length === 0 || segments[0] === "overview") {
      crumbs.push({ label: "Overview", href: "/overview" });
      addTabCrumb(OVERVIEW_TAB_LABELS);
      return crumbs;
    }

    switch (segments[0]) {
      case "retail-insights":
        crumbs.push({ label: "Retail Insights", href: "/retail-insights" });
        addTabCrumb(RETAIL_TAB_LABELS);
        return crumbs;
      case "wholesale":
        crumbs.push({ label: "Wholesale", href: "/wholesale" });
        addTabCrumb(WHOLESALE_TAB_LABELS);
        return crumbs;
      case "whatsapp-flows":
        crumbs.push({ label: "WhatsApp Flows", href: "/whatsapp-flows" });
        addTabCrumb(WHATSAPP_TAB_LABELS);
        return crumbs;
      case "system-admin": {
        crumbs.push({ label: "System Admin", href: "/system-admin" });
        const section = segments[1];
        if (!section) return crumbs;

        const sectionLabel =
          SYSTEM_ADMIN_SECTION_LABELS[section] || formatSegmentLabel(section);
        crumbs.push({ label: sectionLabel, href: `/system-admin/${section}` });

        if (section === "organizations" && segments[2]) {
          const orgSegment = segments[2];
          const orgLabel = organizationName || decodeURIComponent(orgSegment);
          crumbs.push({
            label: orgLabel,
            href: `/system-admin/organizations/${orgSegment}`,
          });

          const orgTabKey = tabParam || "overview";
          if (orgTabKey !== "overview") {
            crumbs.push({
              label: ORGANIZATION_TAB_LABELS[orgTabKey] || formatSegmentLabel(orgTabKey),
              href: null,
            });
          }
        }
        return crumbs;
      }
      default:
        break;
    }

    let pathAccumulator = "";
    segments.forEach((segment, index) => {
      pathAccumulator += `/${segment}`;
      const isLast = index === segments.length - 1;
      crumbs.push({
        label: formatSegmentLabel(segment),
        href: isLast ? null : pathAccumulator,
      });
    });

    return crumbs;
  }, [pathname, tabParam, organizationName]);

  // Return null if no items (e.g., workflow-builder page)
  if (items.length === 0) {
    return null;
  }

  return (
    <nav className="bg-white/50 dark:bg-[#0a0e12]/50 backdrop-blur-sm border-b border-gray-100 dark:border-[#21262d] px-6 py-3">
      <div className="flex items-center gap-1">
        {items.map((item, index) => (
          <div key={`${item.label}-${index}`} className="flex items-center gap-1">
            {index > 0 && <ChevronRight className="w-4 h-4 text-gray-400 dark:text-slate-500" />}
            {item.href ? (
              <Link
                href={item.href}
                className="text-sm text-[#1ed760] hover:text-[#047857] dark:hover:text-[#5fb878] hover:underline transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-sm text-gray-600 dark:text-gray-400">{item.label}</span>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
};

export default Breadcrumbs;
