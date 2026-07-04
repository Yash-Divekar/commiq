"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building,
  Plus,
  Search,
  MoreVertical,
  Calendar,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PaginatedTable, type PaginatedTableColumn } from "@/components/PaginatedTable";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const ORGANISATIONS_ENDPOINT = "/api/organisations";

interface Organisation {
  id?: string;
  organisationName?: string;
  name?: string;
  slug?: string;
  clerkOrganisationId?: string;
  status?: "active" | "pending" | "suspended";
  typeOfBusiness?: string | null;
  websiteUrl?: string | null;
  contactInfo?: {
    email?: string | null;
    phone?: string | null;
  } | null;
  createdAt?: string;
  updatedAt?: string;
  metadata?: Record<string, unknown>;
}

const getNestedValue = (value: unknown, path: string[]): unknown =>
  path.reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object") {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, value);

const getOrganizationName = (org: Organisation): string =>
  org.organisationName || org.name || org.slug || "Untitled";

const getOrganizationIdentifier = (org: Organisation): string =>
  org.id || org.clerkOrganisationId || org.slug || org.organisationName || "unknown";

const indianDateFormatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const formatIndianDate = (value?: string): string => {
  if (!value) return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "—" : `${indianDateFormatter.format(parsed)} IST`;
};

const normalizeOrganisationsResponse = (payload: unknown): Organisation[] => {
  const asArray = (value: unknown): Organisation[] | null =>
    Array.isArray(value) ? (value as Organisation[]) : null;

  const sources: unknown[] = [
    getNestedValue(payload, ["data", "organisations"]),
    getNestedValue(payload, ["data", "data", "organisations"]),
    getNestedValue(payload, ["data", "data"]),
    getNestedValue(payload, ["organisations"]),
    getNestedValue(payload, ["data", "results"]),
    getNestedValue(payload, ["results"]),
    getNestedValue(payload, ["data"]),
    payload,
  ];

  for (const source of sources) {
    const arr = asArray(source);
    if (arr) {
      return arr.filter((item): item is Organisation => !!item && typeof item === "object");
    }
  }

  return [];
};

const extractTotalCount = (payload: unknown): number | null => {
  const toNumber = (value: unknown): number | null => {
    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
    if (typeof value === "string" && value.trim() !== "") {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  };

  const candidates: unknown[] = [
    getNestedValue(payload, ["data", "meta", "total"]),
    getNestedValue(payload, ["meta", "total"]),
    getNestedValue(payload, ["data", "pagination", "total"]),
    getNestedValue(payload, ["pagination", "total"]),
    getNestedValue(payload, ["data", "total"]),
    getNestedValue(payload, ["total"]),
    getNestedValue(payload, ["data", "count"]),
    getNestedValue(payload, ["count"]),
  ];

  for (const candidate of candidates) {
    const num = toNumber(candidate);
    if (num !== null) {
      return num;
    }
  }

  return null;
};

export default function OrganizationsPage() {
  const router = useRouter();
  const [organizations, setOrganizations] = useState<Organisation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    async function fetchOrganizations() {
      setLoading(true);
      setError(null);
      try {
        const query = new URLSearchParams({
          page: String(page),
          pageSize: String(pageSize),
        });
        const res = await fetch(`${ORGANISATIONS_ENDPOINT}?${query.toString()}`, {
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        if (!res.ok) {
          throw new Error("Failed to fetch organizations");
        }
        const data = await res.json();
        const normalized = normalizeOrganisationsResponse(data);
        setOrganizations(normalized);
        setTotalCount(extractTotalCount(data) ?? normalized.length);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load organizations");
      } finally {
        setLoading(false);
      }
    }
    fetchOrganizations();
  }, [page, pageSize]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredOrgs = organizations.filter((org) => {
    if (!normalizedQuery) return true;
    const name = getOrganizationName(org).toLowerCase();
    const email = (org.contactInfo?.email ?? "").toLowerCase();
    const clerkId = (org.clerkOrganisationId ?? "").toLowerCase();

    return (
      name.includes(normalizedQuery) ||
      email.includes(normalizedQuery) ||
      clerkId.includes(normalizedQuery)
    );
  });

  const effectiveTotal = normalizedQuery ? filteredOrgs.length : totalCount || organizations.length;
  const totalPages = Math.max(1, Math.ceil(Math.max(effectiveTotal, 1) / pageSize));

  type OrganizationAction = "manage" | "view" | "audit";

  const handleOrganizationAction = (action: OrganizationAction, org: Organisation) => {
    const identifier = getOrganizationIdentifier(org);
    const buildUrl = (tab?: string) => {
      const base = `/system-admin/organizations/${encodeURIComponent(identifier)}`;
      const params = new URLSearchParams();
      if (tab) params.set("tab", tab);
      const name = getOrganizationName(org);
      if (name) params.set("orgName", name);
      const query = params.toString();
      return query ? `${base}?${query}` : base;
    };

    switch (action) {
      case "manage":
        router.push(buildUrl());
        break;
      case "view":
        router.push(buildUrl("overview"));
        break;
      case "audit":
        router.push(buildUrl("audit"));
        break;
      default:
        break;
    }
  };

  const columns: PaginatedTableColumn<Organisation>[] = [
    {
      id: "organization",
      header: "Organization",
      cell: (org) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
            <Building className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {getOrganizationName(org)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {org.clerkOrganisationId || "—"}
            </p>
          </div>
        </div>
      ),
      className: "w-[35%]",
    },
    {
      id: "email",
      header: "Contact Email",
      cell: (org) => (
        <span className="text-sm text-gray-700 dark:text-gray-300">
          {org.contactInfo?.email ?? "—"}
        </span>
      ),
      className: "min-w-[150px]",
    },
    {
      id: "website",
      header: "Website",
      cell: (org) =>
        org.websiteUrl ? (
          <a
            href={org.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-emerald-600 hover:underline truncate block max-w-40"
          >
            {org.websiteUrl.replace(/^https?:\/\//, "")}
          </a>
        ) : (
          <span className="text-sm text-gray-500 dark:text-gray-400">—</span>
        ),
      className: "max-w-[200px]",
    },
    {
      id: "type",
      header: "Business Type",
      cell: (org) => (
        <span className="text-sm text-gray-700 dark:text-gray-300">
          {org.typeOfBusiness ?? "—"}
        </span>
      ),
      className: "min-w-[140px]",
    },
    {
      id: "createdAt",
      header: "Created",
      cell: (org) => (
        <span className="text-xs text-gray-500 dark:text-gray-400">{formatIndianDate(org.createdAt)}</span>
      ),
      className: "whitespace-nowrap",
    },
    {
      id: "updatedAt",
      header: "Updated",
      cell: (org) => (
        <span className="text-xs text-gray-500 dark:text-gray-400">{formatIndianDate(org.updatedAt)}</span>
      ),
      className: "whitespace-nowrap",
    },
    {
      id: "actions",
      header: "",
      cell: (org) => (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0"
                aria-label={`Open actions for ${getOrganizationName(org)}`}
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="w-48">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleOrganizationAction("manage", org)}>
                Manage organization
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleOrganizationAction("view", org)}>
                View details
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleOrganizationAction("audit", org)}>
                View audit trail
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
      className: "text-right",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
            Organization Management
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Organizations
          </h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Create, manage, and monitor all organizations on the platform.
          </p>
        </div>
        <Button
          className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2"
          onClick={() => router.push("/system-admin/organizations/create")}
        >
          <Plus className="w-4 h-4" />
          Create Organization
        </Button>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-6">
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Organizations</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {organizations.length}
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
                {organizations.filter((o) => o.status === "active").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-500">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending Approval</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {organizations.filter((o) => o.status === "pending").length}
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
              <p className="text-sm text-gray-500 dark:text-gray-400">Suspended</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {organizations.filter((o) => o.status === "suspended").length}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search organizations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]"
          />
        </div>
      </div>

      {/* Organizations Table */}
      <Card className="bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
        <CardHeader className="border-b border-gray-100 dark:border-[#1f2a3a]">
          <CardTitle className="text-lg text-gray-900 dark:text-white">All Organizations</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {error ? (
            <div className="text-center py-12 text-red-500">{error}</div>
          ) : (
            <PaginatedTable
              columns={columns}
              data={filteredOrgs}
              page={page}
              pageSize={pageSize}
              totalItems={effectiveTotal}
              totalPages={totalPages}
              isLoading={loading}
              emptyMessage={
                searchQuery
                  ? "No organizations match your search."
                  : "No organizations found."
              }
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPage(1);
                setPageSize(size);
              }}
              getRowKey={(org, index) =>
                org.id || org.clerkOrganisationId || `${getOrganizationName(org)}-${index}`
              }
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
