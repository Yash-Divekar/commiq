"use client";

import React, { useEffect, useState } from "react";
import {
  Shield,
  Plus,
  Search,
  MoreVertical,
  Key,
  Users,
  Loader2,
  Lock,
  Unlock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface Role {
  id: string;
  name: string;
  description?: string;
  isSystem: boolean;
  permissions: Permission[];
  userCount?: number;
  createdAt: string;
}

interface Permission {
  id: string;
  name: string;
  description?: string;
  resource: string;
  action: string;
}

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"roles" | "permissions">("roles");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const [rolesRes, permissionsRes] = await Promise.all([
          fetch(`${API_BASE}/api/rbac/roles`, {
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${API_BASE}/api/rbac/permissions`, {
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
        ]);

        if (!rolesRes.ok || !permissionsRes.ok) {
          throw new Error("Failed to fetch RBAC data");
        }

        const rolesData = await rolesRes.json();
        const permissionsData = await permissionsRes.json();

        setRoles(rolesData?.data?.roles || rolesData?.data || []);
        setPermissions(permissionsData?.data?.permissions || permissionsData?.data || []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load RBAC data");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const filteredRoles = roles.filter(
    (role) =>
      role.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPermissions = permissions.filter(
    (perm) =>
      perm.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      perm.resource?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
            Access Control
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Roles & Permissions
          </h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Define roles and assign permissions for fine-grained access control.
          </p>
        </div>
        <Button className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2">
          <Plus className="w-4 h-4" />
          {activeTab === "roles" ? "Create Role" : "Create Permission"}
        </Button>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-6">
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Roles</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{roles.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-500">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">System Roles</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {roles.filter((r) => r.isSystem).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-500">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Permissions</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {permissions.length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-500">
              <Unlock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Custom Roles</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {roles.filter((r) => !r.isSystem).length}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Tabs */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === "roles" ? "default" : "outline"}
          onClick={() => setActiveTab("roles")}
          className={activeTab === "roles" ? "bg-emerald-500 hover:bg-emerald-600" : ""}
        >
          <Shield className="w-4 h-4 mr-2" />
          Roles
        </Button>
        <Button
          variant={activeTab === "permissions" ? "default" : "outline"}
          onClick={() => setActiveTab("permissions")}
          className={activeTab === "permissions" ? "bg-emerald-500 hover:bg-emerald-600" : ""}
        >
          <Key className="w-4 h-4 mr-2" />
          Permissions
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
            {activeTab === "roles" ? "All Roles" : "All Permissions"}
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
          ) : activeTab === "roles" ? (
            filteredRoles.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">No roles found</div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-[#1f2a3a]">
                {filteredRoles.map((role) => (
                  <div
                    key={role.id}
                    className="p-4 flex flex-wrap md:flex-nowrap md:items-center gap-4 hover:bg-gray-50 dark:hover:bg-[#0a0e12] transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
                        <Shield className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                          {role.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {role.description || "No description"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Key className="w-4 h-4" />
                      <span>{role.permissions?.length || 0} permissions</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>{role.userCount || 0} users</span>
                    </div>
                    {role.isSystem && (
                      <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-950/30 dark:text-purple-300">
                        System
                      </Badge>
                    )}
                    <Button variant="ghost" size="icon" className="shrink-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )
          ) : filteredPermissions.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              No permissions found
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-[#1f2a3a]">
              {filteredPermissions.map((perm) => (
                <div
                  key={perm.id}
                  className="p-4 flex flex-wrap md:flex-nowrap md:items-center gap-4 hover:bg-gray-50 dark:hover:bg-[#0a0e12] transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                      <Key className="w-5 h-5 text-blue-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {perm.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {perm.description || `${perm.resource}:${perm.action}`}
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                    {perm.resource}
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300">
                    {perm.action}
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
