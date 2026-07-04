"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AnimatedEntry from "@/components/AnimatedEntry";
import CardActions from "@/components/CardActions";
import AnimatedNumber from "@/components/AnimatedNumber";

const orders = [
  { id: "PFM-B2B-001", client: "Luxe Boutique Mumbai", date: "2024-10-12", amount: "₹456,000", status: "Delivered" },
  { id: "PFM-B2B-002", client: "Elite Fragrance Retailers Delhi", date: "2024-10-11", amount: "₹324,000", status: "Shipped" },
  { id: "PFM-B2B-003", client: "Prestige Beauty Co. Bangalore", date: "2024-10-10", amount: "₹289,000", status: "Processing" },
  { id: "PFM-B2B-004", client: "Royal Scent Distributors", date: "2024-10-09", amount: "₹512,000", status: "Delivered" },
  { id: "PFM-B2B-005", client: "Essence Premium Stores", date: "2024-10-08", amount: "₹398,000", status: "Shipped" },
  { id: "PFM-B2B-006", client: "Aroma Palace Hyderabad", date: "2024-10-07", amount: "₹445,000", status: "Delivered" },
];

const stats = [
  { title: "Total Wholesale Revenue", value: "₹4,065,000", change: "+22.5%", note: "vs last period" },
  { title: "Active Wholesale Partners", value: "10", change: "+2", note: "new this month" },
];

const statusClass = (status: string) => {
  switch (status) {
    case "Delivered":
      return "bg-emerald-600";
    case "Shipped":
      return "bg-emerald-200 text-emerald-800";
    case "Processing":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const parseNumeric = (val: string) => {
  try {
    const n = parseInt(val.replace(/[^0-9.-]/g, ""), 10);
    return isNaN(n) ? 0 : n;
  } catch (e) {
    return 0;
  }
};

const Wholesale: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0a0e12] p-2 sm:p-4 md:p-6 space-y-4 md:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-6">
        {stats.map((s, i) => {
          const numeric = parseNumeric(s.value);
          return (
            <AnimatedEntry key={i} delay={i * 80} className="h-full">
              <Card className="relative group bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] hover:shadow-md transition-all">
                <CardActions
                  infoContent={<div className="text-sm text-gray-700 dark:text-gray-200">{s.title} — {s.note}</div>}
                  onMore={() => console.log("wholesale stat more", s.title)}
                />
                <CardContent className="p-3 md:p-4 lg:p-6">
                  <div className="flex items-start justify-between gap-2 md:gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mb-1 md:mb-2 font-medium truncate">{s.title}</p>
                      <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3 overflow-wrap-break-word">
                        <AnimatedNumber
                          value={numeric}
                          format={(v) => (s.value.trim().startsWith("₹") ? `₹${v.toLocaleString()}` : v.toLocaleString())}
                        />
                      </p>
                      <div className="flex items-center gap-1 md:gap-2 text-xs md:text-sm flex-wrap">
                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">{s.change}</span>
                        <span className="text-gray-500 dark:text-gray-400">{s.note}</span>
                      </div>
                    </div>
                    <div className="bg-emerald-50 dark:bg-emerald-950/30 p-2 md:p-3 rounded-lg shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h18v4H3V3z M3 11h18v10H3V11z" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedEntry>
          );
        })}
      </div>

      <AnimatedEntry delay={200}>
        <Card className="relative group bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d]">
          <CardHeader className="p-3 md:p-4 lg:p-6">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">Wholesale Orders</CardTitle>
              <CardActions
                infoContent={<div className="text-sm text-gray-700 dark:text-gray-200">Quick filters and order actions</div>}
                onMore={() => console.log("orders more")}
              />
            </div>
          </CardHeader>
          <CardContent className="p-2 md:p-4 lg:p-6">
            <div className="flex flex-row gap-3 md:gap-4 mb-4">
              <div className="flex-1">
                <Input placeholder="Search by order ID or client name..." className="bg-gray-50 dark:bg-[#0a0e12] border-gray-200 dark:border-[#21262d] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 text-xs md:text-sm" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-auto sm:min-w-32 bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] text-gray-900 dark:text-white text-xs md:text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d]">
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="overflow-x-auto -mx-2 md:mx-0">
              <div className="space-y-2">
                <div className="grid grid-cols-5 gap-2 text-xs md:text-sm font-medium text-gray-600 dark:text-gray-300 px-2 md:px-0">
                  <div>Order ID</div>
                  <div className="hidden sm:block">Client Name</div>
                  <div>Date</div>
                  <div>Amount</div>
                  <div>Status</div>
                </div>
                {orders.map((o, idx) => (
                  <AnimatedEntry key={idx} delay={idx * 30} className="">
                    <div className="grid grid-cols-5 gap-2 bg-white dark:bg-[#1a1f28] border border-gray-100 dark:border-[#21262d] rounded-lg p-2 md:p-4 text-xs md:text-sm text-gray-900 dark:text-gray-200 hover:shadow-md transition-shadow">
                      <div className="truncate">{o.id}</div>
                      <div className="hidden sm:block truncate">{o.client}</div>
                      <div className="truncate">{o.date}</div>
                      <div>{o.amount}</div>
                      <div>
                        <Badge variant={o.status === "Delivered" ? "default" : "secondary"} className={statusClass(o.status)}>
                          {o.status}
                        </Badge>
                      </div>
                    </div>
                  </AnimatedEntry>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </AnimatedEntry>
    </div>
  );
};

export default Wholesale;
