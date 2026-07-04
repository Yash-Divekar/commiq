"use client";

import React from "react";
import { useAccessControl } from "@/app/providers/AccessProvider";
import { AccessRule, isRuleSatisfied } from "@/lib/auth/access-rules";

interface AccessGuardProps {
  requirement?: AccessRule;
  fallback?: React.ReactNode;
  loadingFallback?: React.ReactNode;
  children: React.ReactNode;
}

const DefaultDenied = () => (
  <div className="w-full max-w-3xl mx-auto mt-12 rounded-xl border border-dashed border-gray-200 dark:border-[#2d333b] bg-white/60 dark:bg-[#111419]/60 p-8 text-center">
    <div className="text-2xl mb-4">🔒</div>
    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Access restricted</h2>
    <p className="text-sm text-gray-600 dark:text-gray-400">
      You do not have the required role, permission, or feature flag to view this section. If this is unexpected, please contact your administrator.
    </p>
  </div>
);

const DefaultLoading = () => (
  <div className="w-full max-w-3xl mx-auto mt-12 rounded-xl border border-gray-200 dark:border-[#2d333b] bg-white/60 dark:bg-[#111419]/60 p-6 text-center text-sm text-gray-600 dark:text-gray-300">
    Validating your dashboard access...
  </div>
);

export function AccessGuard({ requirement, fallback, loadingFallback, children }: AccessGuardProps) {
  const access = useAccessControl();

  if (!access.isReady) {
    return (loadingFallback || <DefaultLoading />);
  }

  const allowed = isRuleSatisfied(requirement, access);
  if (!allowed) {
    return (fallback || <DefaultDenied />);
  }

  return <>{children}</>;
}
