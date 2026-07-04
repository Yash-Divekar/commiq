"use client";

import React, { useEffect, useState } from "react";
import {
  Shield,
  Search,
  MoreVertical,
  AlertTriangle,
  LogIn,
  LogOut,
  UserPlus,
  UserMinus,
  Settings,
  FileText,
  Loader2,
  Filter,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface AuditLog {
  id: string;
  eventType: string;
  action: string;
  actorId?: string;
  actorEmail?: string;
  targetType?: string;
  targetId?: string;
  targetName?: string;
  organisationId?: string;
  organisationName?: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
  severity: "info" | "warning" | "error" | "critical";
}

const EVENT_ICONS: Record<string, React.ReactNode> = {
  login: <LogIn className="w-4 h-4" />,
  logout: <LogOut className="w-4 h-4" />,
  user_created: <UserPlus className="w-4 h-4" />,
  user_deleted: <UserMinus className="w-4 h-4" />,
  settings_changed: <Settings className="w-4 h-4" />,
  security: <Shield className="w-4 h-4" />,
  default: <FileText className="w-4 h-4" />,
};

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    async function fetchLogs() {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({ page: page.toString(), limit: "50" });
        if (severityFilter !== "all") params.append("severity", severityFilter);
        if (searchQuery) params.append("search", searchQuery);

        const res = await fetch(`${API_BASE}/api/audit-logs?${params}`, {
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch audit logs");

        const data = await res.json();
        const logsData = data?.data?.logs || data?.data || [];
        setLogs(logsData);
        setHasMore(logsData.length >= 50);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load audit logs");
      } finally {
        setLoading(false);
      }
    }
    fetchLogs();
  }, [page, severityFilter, searchQuery]);

  const severityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-300";
      case "error":
        return "bg-orange-100 text-orange-700 dark:bg-orange-950/30 dark:text-orange-300";
      case "warning":
        return "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300";
      default:
        return "bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300";
    }
  };

  const getIcon = (eventType: string) => {
    return EVENT_ICONS[eventType.toLowerCase()] || EVENT_ICONS.default;
  };

  const totalCritical = logs.filter((l) => l.severity === "critical").length;
  const totalWarning = logs.filter((l) => l.severity === "warning").length;

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
            Security & Compliance
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Audit Logs
          </h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Monitor and track all system activities and security events.
          </p>
        </div>
        <Button variant="outline" className="gap-2 border-gray-200 dark:border-[#1f2a3a]">
          <FileText className="w-4 h-4" />
          Export Logs
        </Button>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-6">
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Events</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{logs.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Critical</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{totalCritical}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-500">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Warnings</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{totalWarning}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-500">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Today&apos;s Events</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {logs.filter((l) => {
                  const today = new Date().toDateString();
                  return new Date(l.timestamp).toDateString() === today;
                }).length}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search events, users, or actions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={severityFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSeverityFilter("all")}
            className={severityFilter === "all" ? "bg-emerald-500 hover:bg-emerald-600" : ""}
          >
            All
          </Button>
          <Button
            variant={severityFilter === "critical" ? "default" : "outline"}
            size="sm"
            onClick={() => setSeverityFilter("critical")}
            className={severityFilter === "critical" ? "bg-red-500 hover:bg-red-600" : ""}
          >
            Critical
          </Button>
          <Button
            variant={severityFilter === "warning" ? "default" : "outline"}
            size="sm"
            onClick={() => setSeverityFilter("warning")}
            className={severityFilter === "warning" ? "bg-amber-500 hover:bg-amber-600" : ""}
          >
            Warning
          </Button>
          <Button
            variant={severityFilter === "info" ? "default" : "outline"}
            size="sm"
            onClick={() => setSeverityFilter("info")}
            className={severityFilter === "info" ? "bg-blue-500 hover:bg-blue-600" : ""}
          >
            Info
          </Button>
        </div>
      </div>

      {/* Logs Table */}
      <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
        <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a] flex flex-row items-center justify-between">
          <CardTitle className="text-lg text-gray-900 dark:text-white">Event History</CardTitle>
          <Button variant="ghost" size="sm" className="gap-2">
            <Filter className="w-4 h-4" />
            More Filters
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
              <span className="ml-2 text-gray-500">Loading logs...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">{error}</div>
          ) : logs.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">No logs found</div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-[#1f2a3a]">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 flex flex-wrap md:flex-nowrap md:items-center gap-3 hover:bg-gray-50 dark:hover:bg-[#0a0e12] transition-colors"
                >
                  <div
                    className={`p-2 rounded-lg ${
                      log.severity === "critical"
                        ? "bg-red-50 dark:bg-red-900/20 text-red-500"
                        : log.severity === "warning"
                        ? "bg-amber-50 dark:bg-amber-900/20 text-amber-500"
                        : "bg-blue-50 dark:bg-blue-900/20 text-blue-500"
                    }`}
                  >
                    {getIcon(log.eventType)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {log.action}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {log.actorEmail || log.actorId || "System"} · {log.organisationName || "N/A"}
                    </p>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 shrink-0">
                    {new Date(log.timestamp).toLocaleString()}
                  </div>
                  <Badge className={`capitalize shrink-0 ${severityBadge(log.severity)}`}>
                    {log.severity}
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

      {/* Pagination */}
      {!loading && logs.length > 0 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <span className="flex items-center px-4 text-sm text-gray-500 dark:text-gray-400">
            Page {page}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={!hasMore}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
