"use client";

import React, { useEffect, useState } from "react";
import {
  Users,
  Search,
  MoreVertical,
  Mail,
  Shield,
  UserCheck,
  UserX,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface User {
  id: string;
  clerkUserId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  status: "active" | "pending" | "suspended";
  organisationId?: string;
  organisationName?: string;
  lastLoginAt?: string;
  createdAt: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/users`, {
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }
      const data = await res.json();
      setUsers(data?.data?.users || data?.data || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  async function syncUsers() {
    setSyncing(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error("Failed to sync users");
      }
      await fetchUsers();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to sync users");
    } finally {
      setSyncing(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.lastName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusBadge = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300";
      case "pending":
        return "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300";
      case "suspended":
        return "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-950/30 dark:text-gray-300";
    }
  };

  const roleBadge = (role?: string) => {
    switch (role?.toLowerCase()) {
      case "system_admin":
      case "superadmin":
        return "bg-purple-100 text-purple-700 dark:bg-purple-950/30 dark:text-purple-300";
      case "admin":
        return "bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-950/30 dark:text-gray-300";
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
            User Management
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Users
          </h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Manage users across all organizations. Sync with Clerk and manage access.
          </p>
        </div>
        <Button
          onClick={syncUsers}
          disabled={syncing}
          className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${syncing ? "animate-spin" : ""}`} />
          {syncing ? "Syncing..." : "Sync Users from Clerk"}
        </Button>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-6">
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Users</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{users.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Active</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {users.filter((u) => u.status === "active").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-500">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Admins</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {users.filter((u) => ["admin", "system_admin", "superadmin"].includes(u.role?.toLowerCase() || "")).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500">
              <UserX className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Suspended</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {users.filter((u) => u.status === "suspended").length}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]"
          />
        </div>
      </div>

      {/* Users Table */}
      <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
        <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
          <CardTitle className="text-lg text-gray-900 dark:text-white">All Users</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
              <span className="ml-2 text-gray-500">Loading users...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">{error}</div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">No users found</div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-[#1f2a3a]">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="p-4 flex flex-wrap md:flex-nowrap md:items-center gap-4 hover:bg-gray-50 dark:hover:bg-[#0a0e12] transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-semibold">
                      {user.firstName?.[0] || user.email?.[0]?.toUpperCase() || "U"}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {user.firstName} {user.lastName}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <Mail className="w-3 h-3" />
                        <span className="truncate">{user.email}</span>
                      </div>
                    </div>
                  </div>
                  {user.organisationName && (
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {user.organisationName}
                    </div>
                  )}
                  {user.role && (
                    <Badge className={`capitalize ${roleBadge(user.role)}`}>{user.role}</Badge>
                  )}
                  <Badge className={`capitalize ${statusBadge(user.status)}`}>{user.status}</Badge>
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
