"use client";

import React, { useEffect, useState } from "react";
import {
  Key,
  Plus,
  Search,
  MoreVertical,
  Copy,
  Trash2,
  RefreshCw,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
  Shield,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
  lastUsedAt?: string;
  expiresAt?: string;
  status: "active" | "revoked" | "expired";
  organisationId?: string;
  organisationName?: string;
  scopes: string[];
  rateLimit?: number;
  requestsThisMonth?: number;
}

export default function ApiKeysPage() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newKeyValue, setNewKeyValue] = useState<string | null>(null);
  const [showKey, setShowKey] = useState<Record<string, boolean>>({});

  useEffect(() => {
    async function fetchApiKeys() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/api/api-keys`, {
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch API keys");

        const data = await res.json();
        setApiKeys(data?.data?.keys || data?.data || []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load API keys");
      } finally {
        setLoading(false);
      }
    }
    fetchApiKeys();
  }, []);

  const handleCreateKey = async () => {
    // TODO: Implement create key modal and API call
    setShowCreateModal(true);
  };

  const handleRevokeKey = async (keyId: string) => {
    if (!confirm("Are you sure you want to revoke this API key? This action cannot be undone.")) {
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/api-keys/${keyId}/revoke`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to revoke key");
      setApiKeys((keys) =>
        keys.map((k) => (k.id === keyId ? { ...k, status: "revoked" as const } : k))
      );
    } catch (err) {
      console.error("Error revoking key:", err);
    }
  };

  const handleCopyKey = (prefix: string) => {
    navigator.clipboard.writeText(prefix);
    // TODO: Show toast notification
  };

  const filteredKeys = apiKeys.filter(
    (key) =>
      key.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      key.prefix?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      key.organisationName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusBadge = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300";
      case "revoked":
        return "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-300";
      case "expired":
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const activeKeys = apiKeys.filter((k) => k.status === "active").length;
  const totalRequests = apiKeys.reduce((acc, k) => acc + (k.requestsThisMonth || 0), 0);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
            Developer Tools
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">API Keys</h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Manage API keys for programmatic access to CommIQ services.
          </p>
        </div>
        <Button
          onClick={handleCreateKey}
          className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2"
        >
          <Plus className="w-4 h-4" />
          Generate API Key
        </Button>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-6">
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Keys</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {apiKeys.length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-500">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Active</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{activeKeys}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-500">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Requests This Month</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {totalRequests.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500">
              <XCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Revoked</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {apiKeys.filter((k) => k.status === "revoked").length}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search API keys..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]"
        />
      </div>

      {/* New Key Alert */}
      {newKeyValue && (
        <Card className="bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900">
          <CardContent className="p-4 flex items-start gap-4">
            <Shield className="w-5 h-5 text-amber-500 mt-1 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                Your new API key has been created
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">
                Copy it now! You won&apos;t be able to see it again.
              </p>
              <div className="mt-2 flex items-center gap-2 font-mono text-sm bg-white dark:bg-[#0a0e12] rounded px-3 py-2">
                <code className="truncate flex-1">{newKeyValue}</code>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    navigator.clipboard.writeText(newKeyValue);
                  }}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setNewKeyValue(null)}>
              <XCircle className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Keys List */}
      <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
        <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
          <CardTitle className="text-lg text-gray-900 dark:text-white">All API Keys</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
              <span className="ml-2 text-gray-500">Loading API keys...</span>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">{error}</div>
          ) : filteredKeys.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <Key className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No API keys found</p>
              <Button
                variant="link"
                onClick={handleCreateKey}
                className="text-emerald-500 hover:text-emerald-600"
              >
                Generate your first API key
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-[#1f2a3a]">
              {filteredKeys.map((key) => (
                <div
                  key={key.id}
                  className="p-4 flex flex-wrap lg:flex-nowrap items-center gap-3 hover:bg-gray-50 dark:hover:bg-[#0a0e12] transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div
                      className={`p-2 rounded-lg ${
                        key.status === "active"
                          ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                      }`}
                    >
                      <Key className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {key.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <code className="font-mono">
                          {showKey[key.id] ? key.prefix : `${key.prefix.slice(0, 8)}...`}
                        </code>
                        <button
                          onClick={() =>
                            setShowKey((s) => ({ ...s, [key.id]: !s[key.id] }))
                          }
                          className="hover:text-gray-700 dark:hover:text-gray-300"
                        >
                          {showKey[key.id] ? (
                            <EyeOff className="w-3 h-3" />
                          ) : (
                            <Eye className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 shrink-0 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {key.lastUsedAt
                      ? `Last used ${new Date(key.lastUsedAt).toLocaleDateString()}`
                      : "Never used"}
                  </div>
                  {key.scopes?.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {key.scopes.slice(0, 2).map((scope) => (
                        <Badge
                          key={scope}
                          variant="outline"
                          className="text-xs border-gray-200 dark:border-[#1f2a3a]"
                        >
                          {scope}
                        </Badge>
                      ))}
                      {key.scopes.length > 2 && (
                        <Badge
                          variant="outline"
                          className="text-xs border-gray-200 dark:border-[#1f2a3a]"
                        >
                          +{key.scopes.length - 2}
                        </Badge>
                      )}
                    </div>
                  )}
                  <Badge className={`capitalize shrink-0 ${statusBadge(key.status)}`}>
                    {key.status}
                  </Badge>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopyKey(key.prefix)}
                      title="Copy key prefix"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    {key.status === "active" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRevokeKey(key.id)}
                        title="Revoke key"
                        className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Modal Placeholder */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-md mx-4 bg-white dark:bg-[#0f1520]">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Generate New API Key</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Key Name
                </label>
                <Input placeholder="e.g., Production Server" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Scopes
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Select permissions for this key
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {["read:users", "write:users", "read:orgs", "write:orgs"].map((scope) => (
                    <Badge
                      key={scope}
                      variant="outline"
                      className="cursor-pointer hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                    >
                      {scope}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button className="bg-emerald-500 hover:bg-emerald-600">Generate Key</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
