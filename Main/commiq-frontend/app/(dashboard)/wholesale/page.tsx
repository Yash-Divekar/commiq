"use client"
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Wholesale from "../../components/Wholesale";
import Orders from "../../components/tabs/wholesale/Orders";
import Customers from "../../components/tabs/wholesale/Customers";
import Pricing from "../../components/tabs/wholesale/Pricing";
import Shipments from "../../components/tabs/wholesale/Shipments";
import { AccessGuard } from "@/components/AccessGuard";

function WholesaleContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "home";

  return (
    <div>
      {tab === "home" && <Wholesale />}
      {tab === "orders" && <Orders />}
      {tab === "customers" && <Customers />}
      {tab === "pricing" && <Pricing />}
      {tab === "shipments" && <Shipments />}
    </div>
  );
}

export default function WholesalePage() {
  return (
    <AccessGuard requirement={{ features: ["wholesale"], permissions: ["wholesale:view", "wholesale:read"] }}>
      <Suspense fallback={<div className="p-6">Loading...</div>}>
        <WholesaleContent />
      </Suspense>
    </AccessGuard>
  );
}
