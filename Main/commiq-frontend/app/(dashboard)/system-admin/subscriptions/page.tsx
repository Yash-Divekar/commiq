"use client";

import React, { useEffect, useState } from "react";
import {
  CreditCard,
  Plus,
  Search,
  MoreVertical,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
  DollarSign,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface Plan {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  interval: "monthly" | "yearly";
  features: string[];
  isActive: boolean;
}

interface Subscription {
  id: string;
  organisationId: string;
  organisationName?: string;
  planId: string;
  planName?: string;
  status: "active" | "cancelled" | "past_due" | "trialing";
  currentPeriodStart: string;
  currentPeriodEnd: string;
  createdAt: string;
}

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"subscriptions" | "plans">("subscriptions");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const [subsRes, plansRes] = await Promise.all([
          fetch(`${API_BASE}/api/billing/subscriptions`, {
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${API_BASE}/api/billing/plans`, {
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
        ]);

        if (!subsRes.ok || !plansRes.ok) {
          throw new Error("Failed to fetch billing data");
        }

        const subsData = await subsRes.json();
        const plansData = await plansRes.json();

        setSubscriptions(subsData?.data?.subscriptions || subsData?.data || []);
        setPlans(plansData?.data?.plans || plansData?.data || []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load billing data");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const filteredSubscriptions = subscriptions.filter(
    (sub) =>
      sub.organisationName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.planName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPlans = plans.filter(
    (plan) =>
      plan.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plan.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusBadge = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300";
      case "trialing":
        return "bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300";
      case "past_due":
        return "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300";
      case "cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-950/30 dark:text-gray-300";
    }
  };

  const totalMRR = subscriptions
    .filter((s) => s.status === "active")
    .reduce((acc, sub) => {
      const plan = plans.find((p) => p.id === sub.planId);
      return acc + (plan?.price || 0);
    }, 0);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
            Billing Management
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Subscriptions & Plans
          </h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Manage subscription plans and monitor billing across organizations.
          </p>
        </div>
        <Button className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2">
          <Plus className="w-4 h-4" />
          {activeTab === "plans" ? "Create Plan" : "New Subscription"}
        </Button>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-6">
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Subscriptions</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {subscriptions.length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Active</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {subscriptions.filter((s) => s.status === "active").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-500">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Est. MRR</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                ${totalMRR.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-500">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Available Plans</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {plans.filter((p) => p.isActive).length}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Tabs */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === "subscriptions" ? "default" : "outline"}
          onClick={() => setActiveTab("subscriptions")}
          className={activeTab === "subscriptions" ? "bg-emerald-500 hover:bg-emerald-600" : ""}
        >
          <CreditCard className="w-4 h-4 mr-2" />
          Subscriptions
        </Button>
        <Button
          variant={activeTab === "plans" ? "default" : "outline"}
          onClick={() => setActiveTab("plans")}
          className={activeTab === "plans" ? "bg-emerald-500 hover:bg-emerald-600" : ""}
        >
          <Package className="w-4 h-4 mr-2" />
          Plans
        </Button>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]"
          />
        </div>
      </div>

      {/* Content */}
      <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
        <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
          <CardTitle className="text-lg text-gray-900 dark:text-white">
            {activeTab === "subscriptions" ? "All Subscriptions" : "All Plans"}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
              <span className="ml-2 text-gray-500">Loading...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">{error}</div>
          ) : activeTab === "subscriptions" ? (
            filteredSubscriptions.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                No subscriptions found
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-[#1f2a3a]">
                {filteredSubscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-4 flex flex-wrap md:flex-nowrap md:items-center gap-4 hover:bg-gray-50 dark:hover:bg-[#0a0e12] transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
                        <CreditCard className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                          {sub.organisationName || sub.organisationId}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {sub.planName || "Unknown Plan"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>
                        Ends {new Date(sub.currentPeriodEnd).toLocaleDateString()}
                      </span>
                    </div>
                    <Badge className={`capitalize ${statusBadge(sub.status)}`}>{sub.status}</Badge>
                    <Button variant="ghost" size="icon" className="shrink-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )
          ) : filteredPlans.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">No plans found</div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-[#1f2a3a]">
              {filteredPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="p-4 flex flex-wrap md:flex-nowrap md:items-center gap-4 hover:bg-gray-50 dark:hover:bg-[#0a0e12] transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                      <Package className="w-5 h-5 text-purple-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {plan.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {plan.description || "No description"}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">
                    ${plan.price}/{plan.interval === "monthly" ? "mo" : "yr"}
                  </div>
                  <Badge
                    className={
                      plan.isActive
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300"
                        : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    }
                  >
                    {plan.isActive ? "Active" : "Inactive"}
                  </Badge>
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
