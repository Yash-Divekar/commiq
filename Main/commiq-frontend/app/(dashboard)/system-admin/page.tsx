"use client";

import React from "react";
import {
  ShieldCheck,
  Activity,
  Server,
  Users2,
  Cpu,
  BellRing,
  Database,
  AlertTriangle,
  Globe,
  LockKeyhole,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
} from "recharts";

const kpis = [
  {
    title: "Active Organizations",
    value: "148",
    delta: "+6.4%",
    caption: "vs last week",
    icon: Globe,
  },
  {
    title: "Provisioned Users",
    value: "12,480",
    delta: "+3.1%",
    caption: "licenses in use",
    icon: Users2,
  },
  {
    title: "Automations Today",
    value: "32,914",
    delta: "+18%",
    caption: "flow executions",
    icon: Cpu,
  },
  {
    title: "Open Tickets",
    value: "27",
    delta: "-9%",
    caption: "SLA breaches",
    icon: BellRing,
  },
];

const uptimeSeries = [
  { time: "00:00", uptime: 99.98 },
  { time: "04:00", uptime: 99.97 },
  { time: "08:00", uptime: 99.99 },
  { time: "12:00", uptime: 99.95 },
  { time: "16:00", uptime: 99.96 },
  { time: "20:00", uptime: 99.99 },
  { time: "24:00", uptime: 99.98 },
];

const serviceLoad = [
  { service: "API", requests: 182000, latency: 210 },
  { service: "Flows", requests: 121000, latency: 190 },
  { service: "Webhooks", requests: 87000, latency: 240 },
  { service: "Commerce", requests: 104000, latency: 205 },
];

const pendingApprovals = [
  {
    org: "Luminex Labs",
    owner: "Aanya Kapoor",
    requested: "Role: Security Admin",
    submitted: "28 mins ago",
    risk: "High",
  },
  {
    org: "Verdant Retail",
    owner: "Daniel Pereira",
    requested: "API scope: transactions:*",
    submitted: "1 hr ago",
    risk: "Medium",
  },
  {
    org: "CommIQ Demo",
    owner: "Internal",
    requested: "SSO enforcement",
    submitted: "3 hrs ago",
    risk: "Low",
  },
];

const auditLog = [
  {
    id: "AL-9321",
    actor: "system_admin",
    action: "Rotated all webhook signing keys",
    scope: "Global",
    ts: "Just now",
  },
  {
    id: "AL-9312",
    actor: "automation_service",
    action: "Promoted release 2024.12.0",
    scope: "US-East",
    ts: "14 mins ago",
  },
  {
    id: "AL-9304",
    actor: "user_34Y0...AX",
    action: "Granted Org Owner (org_34bWIEuB...)",
    scope: "Identity",
    ts: "1 hr ago",
  },
  {
    id: "AL-9288",
    actor: "user_33LK...1Q",
    action: "Disabled WhatsApp sandbox",
    scope: "Sandbox",
    ts: "4 hrs ago",
  },
];

const alerts = [
  {
    title: "Delayed flow executions",
    severity: "critical",
    detail: "Region AP-South saw queue depth > 2.5x baseline",
  },
  {
    title: "New IP allowlist request",
    severity: "warning",
    detail: "Org Verdant Retail added 52.66.11.0/24",
  },
  {
    title: "Unused service account",
    severity: "info",
    detail: "svc-whatsapp-publisher idle for 14 days",
  },
];

const severityBadge = (level: string) => {
  switch (level) {
    case "critical":
      return "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-300";
    case "warning":
      return "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300";
    default:
      return "bg-sky-100 text-sky-700 dark:bg-sky-950/30 dark:text-sky-300";
  }
};

const queueLoads = ["w-[65%]", "w-[92%]", "w-[48%]"];

export default function SystemAdminPage() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
              System Command Center
            </p>
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
              System Administrator Overview
            </h1>
            <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
              Monitor platform health, orchestrate organizations, and respond to operational risks in real time.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a] shadow-sm">
              <CardContent className="p-3">
                <p className="text-xs text-gray-500 dark:text-gray-400">Global uptime</p>
                <p className="text-2xl font-semibold text-emerald-500">99.98%</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">rolling 24h</p>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a] shadow-sm">
              <CardContent className="p-3">
                <p className="text-xs text-gray-500 dark:text-gray-400">Active incidents</p>
                <p className="text-2xl font-semibold text-rose-500">02</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">all regions</p>
              </CardContent>
            </Card>
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-6">
          {kpis.map((item) => (
            <Card key={item.title} className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a] shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.title}</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">{item.value}</p>
                  <p className="text-xs text-emerald-500 font-medium">{item.delta}</p>
                  <p className="text-[11px] text-gray-400 dark:text-gray-500">{item.caption}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          <Card className="lg:col-span-2 bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
            <CardHeader className="flex flex-col gap-1 border-b border-gray-100 dark:border-[#1f2a3a]">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Global uptime resilience (24h)
              </div>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Reliability Envelope</CardTitle>
            </CardHeader>
            <CardContent className="h-72 pt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={uptimeSeries} margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="uptime" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" stroke="#152032" vertical={false} />
                  <XAxis dataKey="time" tick={{ fill: "#9aa0a6", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#9aa0a6", fontSize: 12 }} domain={[99.9, 100]} tickFormatter={(v) => `${v.toFixed(2)}%`} axisLine={false} tickLine={false} width={60} />
                  <Tooltip
                    contentStyle={{ background: "#0f1520", border: "1px solid #1f2a3a", borderRadius: 8 }}
                    labelStyle={{ color: "#9aa0a6" }}
                    formatter={(value: number) => `${value.toFixed(3)}% uptime`}
                  />
                  <Area type="monotone" dataKey="uptime" stroke="#10b981" fillOpacity={1} fill="url(#uptime)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a] flex flex-col">
            <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Server className="w-4 h-4 text-emerald-500" />
                Pending approvals
              </div>
              <CardTitle className="text-lg text-gray-900 dark:text-white">Access requests</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 divide-y divide-gray-100 dark:divide-[#1f2a3a] p-0">
              {pendingApprovals.map((req) => (
                <div key={req.org} className="p-4 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{req.org}</p>
                    <Badge className={`capitalize ${severityBadge(req.risk.toLowerCase())}`}>{req.risk}</Badge>
                  </div>
                  <p className="text-xs text-gray-400">Owner: {req.owner}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{req.requested}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Submitted {req.submitted}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
            <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Activity className="w-4 h-4 text-emerald-500" />
                Service throughput & latency
              </div>
              <CardTitle className="text-lg text-gray-900 dark:text-white">Traffic heat-map</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={serviceLoad} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2a3a" vertical={false} />
                    <XAxis dataKey="service" tick={{ fill: "#9aa0a6" }} />
                    <YAxis
                      yAxisId="left"
                      label={{ value: "Requests", angle: -90, position: "insideLeft", fill: "#9aa0a6", fontSize: 12 }}
                      tick={{ fill: "#9aa0a6" }}
                      tickFormatter={(val) => `${Math.round(val / 1000)}k`}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fill: "#9aa0a6" }}
                      tickFormatter={(val) => `${val}ms`}
                    />
                    <Tooltip
                      contentStyle={{ background: "#0f1520", border: "1px solid #1f2a3a", borderRadius: 8 }}
                      formatter={(value: number, name) => (name === "latency" ? `${value} ms latency` : `${value.toLocaleString()} requests`)}
                    />
                    <Legend />
                    <Bar yAxisId="left" dataKey="requests" fill="#10b981" radius={[4, 4, 0, 0]} name="Requests" />
                    <Bar yAxisId="right" dataKey="latency" fill="#60a5fa" radius={[4, 4, 0, 0]} name="Latency (ms)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
            <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Database className="w-4 h-4 text-emerald-500" />
                Observability alerts
              </div>
              <CardTitle className="text-lg text-gray-900 dark:text-white">Realtime signals</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              {alerts.map((alert) => (
                <div key={alert.title} className="p-3 rounded-xl border border-gray-100 dark:border-[#1f2a3a] bg-white/70 dark:bg-white/5">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{alert.title}</h3>
                    <Badge className={`text-[11px] ${severityBadge(alert.severity)}`}>{alert.severity}</Badge>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{alert.detail}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
          <Card className="xl:col-span-2 bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
            <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <LockKeyhole className="w-4 h-4 text-emerald-500" />
                Zero-trust audit log
              </div>
              <CardTitle className="text-lg text-gray-900 dark:text-white">Privileged actions</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100 dark:divide-[#1f2a3a]">
                {auditLog.map((entry) => (
                  <div key={entry.id} className="p-4 flex flex-wrap md:flex-nowrap md:items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{entry.action}</p>
                      <p className="text-xs text-gray-500">Actor: {entry.actor}</p>
                    </div>
                    <div className="text-xs text-gray-400">
                      <p>{entry.scope}</p>
                      <p>{entry.ts}</p>
                    </div>
                    <Badge variant="outline" className="text-[11px] border-emerald-500/40 text-emerald-400">
                      {entry.id}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
            <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <AlertTriangle className="w-4 h-4 text-emerald-500" />
                Queue pressure
              </div>
              <CardTitle className="text-lg text-gray-900 dark:text-white">Worker health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              {["Flows Scheduler", "Webhook Dispatcher", "WhatsApp Templates"].map((queue, idx) => (
                <div key={queue} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <p className="text-gray-300">{queue}</p>
                    <span className="text-emerald-400 font-semibold">{["1.8x", "2.5x", "1.2x"][idx]} load</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-linear-to-r from-emerald-500 to-emerald-300 ${queueLoads[idx]}`}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
  );
}
