"use client"
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Overview from "../../components/Overview";
import Trends from "../../components/tabs/overview/Trends";
import KeyMetrics from "../../components/tabs/overview/KeyMetrics";
import Reports from "../../components/tabs/overview/Reports";
import { AccessGuard } from "@/components/AccessGuard";

function OverviewContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "home";

  return (
    <div>
      {tab === "home" && <Overview />}
      {tab === "metrics" && <KeyMetrics />}
      {tab === "trends" && <Trends />}
      {tab === "reports" && <Reports />}
    </div>
  );
}

export default function OverviewPage() {
  return (
    <AccessGuard requirement={{ features: ["overview"], permissions: ["dashboard:overview:view", "overview:view", "overview:read"] }}>
      <Suspense fallback={<div className="p-6">Loading...</div>}>
        <OverviewContent />
      </Suspense>
    </AccessGuard>
  );
}
