"use client"
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import RetailInsights from "../../components/RetailInsights";
import Products from "../../components/tabs/retail-insights/Products";
import Sales from "../../components/tabs/retail-insights/Sales";
import Inventory from "../../components/tabs/retail-insights/Inventory";
import Analytics from "../../components/tabs/retail-insights/Analytics";
import { AccessGuard } from "@/components/AccessGuard";

function RetailInsightsContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "home";

  return (
    <div>
      {tab === "home" && <RetailInsights />}
      {tab === "products" && <Products />}
      {tab === "sales" && <Sales />}
      {tab === "inventory" && <Inventory />}
      {tab === "analytics" && <Analytics />}
    </div>
  );
}

export default function RetailInsightsPage() {
  return (
    <AccessGuard requirement={{ features: ["retail-insights", "retail"], permissions: ["retail:view", "retail-insights:view"] }}>
      <Suspense fallback={<div className="p-6">Loading...</div>}>
        <RetailInsightsContent />
      </Suspense>
    </AccessGuard>
  );
}
