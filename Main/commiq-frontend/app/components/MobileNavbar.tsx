"use client"
import React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Home, BarChart3, ShoppingCart, TrendingUp, MessageCircle, Users, Calendar, Settings } from "lucide-react"
import AnimatedEntry from "@/components/AnimatedEntry";

const MobileNavbar: React.FC = () => {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentTab = searchParams.get("tab") || "home"

  const getTabsConfig = () => {
    if (pathname === "/" || pathname === "/overview") {
      return {
        tabs: [
          { value: "home", label: "Home", icon: Home },
          { value: "metrics", label: "Metrics", icon: BarChart3 },
          { value: "trends", label: "Trends", icon: TrendingUp },
          { value: "reports", label: "Reports", icon: Calendar },
        ],
      };
    } else if (pathname === "/retail-insights") {
      return {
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
        tabs: [
          { value: "home", label: "Home", icon: Home },
          { value: "boutique", label: "Boutique", icon: ShoppingCart },
          { value: "ecommerce", label: "E-Commerce", icon: TrendingUp },
        ],
      };
    }
    return { tabs: [] };
  };

  const config = getTabsConfig()

  const handleTabChange = (value: string) => {
    const params = new URLSearchParams(searchParams)
    params.set("tab", value)
    router.push(`${pathname}?${params.toString()}`)
  }

  if (!config.tabs.length) return null

  return (
    <AnimatedEntry delay={40}>
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white dark:bg-[#111419] border-t border-gray-200 dark:border-[#21262d] z-50 overflow-x-auto">
        <div className="flex items-center h-16 gap-2 px-2 min-w-max md:min-w-full">
        {config.tabs.map((tab) => {
          const Icon = tab.icon
          const active = currentTab === tab.value

          return (
            <button
              key={tab.value}
              onClick={() => handleTabChange(tab.value)}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? "bg-[#1ed760]/10 dark:bg-[#1ed760]/15 text-[#1ed760]"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              }`}
              aria-label={tab.label}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          )
        })}
        </div>
      </nav>
    </AnimatedEntry>
  )
}

export default MobileNavbar
