"use client"
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import WhatsAppFlows from "../../components/WhatsAppFlows";
import Campaigns from "../../components/tabs/whatsapp-flows/Campaigns";
import Templates from "../../components/tabs/whatsapp-flows/Templates";
import Analytics from "../../components/tabs/whatsapp-flows/Analytics";
import Settings from "../../components/tabs/whatsapp-flows/Settings";
import { AccessGuard } from "@/components/AccessGuard";

function WhatsAppFlowsContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "home";

  return (
    <div>
      {tab === "home" && <WhatsAppFlows />}
      {tab === "campaigns" && <Campaigns />}
      {tab === "templates" && <Templates />}
      {tab === "analytics" && <Analytics />}
      {tab === "settings" && <Settings />}
    </div>
  );
}

export default function WhatsAppFlowsPage() {
  return (
    <AccessGuard requirement={{ features: ["whatsapp-flows", "whatsapp"], permissions: ["whatsapp:view", "whatsapp:flows:view"] }}>
      <Suspense fallback={<div className="p-6">Loading...</div>}>
        <WhatsAppFlowsContent />
      </Suspense>
    </AccessGuard>
  );
}
