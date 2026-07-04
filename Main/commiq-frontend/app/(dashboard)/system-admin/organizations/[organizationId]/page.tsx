"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Building,
  Globe,
  Mail,
  Shield,
  Users,
  CreditCard,
  ReceiptText,
  Activity,
  Loader2,
  UserPlus,
  MailPlus,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type CreateUserPayload } from "@/lib/api/userService";

const ORGANISATIONS_ENDPOINT = "/api/organisations";

const ORGANIZATION_TABS = [
  { value: "overview", label: "Overview" },
  { value: "users", label: "Users" },
  { value: "roles", label: "Roles & Permissions" },
  { value: "subscription", label: "Subscription & Plans" },
  { value: "audit", label: "Audit Logs" },
  { value: "billing", label: "Billing Info" },
] as const;

interface OrganisationDetail {
  id?: string;
  organisationName?: string;
  name?: string;
  slug?: string;
  clerkOrganisationId?: string;
  typeOfBusiness?: string | null;
  websiteUrl?: string | null;
  contactInfo?: {
    email?: string | null;
    phone?: string | null;
  } | null;
  ownerDetails?: {
    name?: string | null;
    email?: string | null;
    phone?: string | null;
  } | null;
  metadata?: Record<string, unknown> | null;
  createdAt?: string;
  updatedAt?: string;
  activeSubscription?: Record<string, unknown> | null;
  activeSubscriptionId?: string | null;
  gstinOrPan?: string | null;
  termsOfServiceUrl?: string | null;
  privacyPolicyUrl?: string | null;
}

type OrgUserForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: NonNullable<CreateUserPayload["role"]>;
  status: NonNullable<CreateUserPayload["status"]>;
};

const extractOrganisationPayload = (payload: unknown): OrganisationDetail | null => {
  if (!payload || typeof payload !== "object") return null;
  const asRecord = payload as Record<string, unknown>;
  const candidates = [
    asRecord,
    (asRecord.data as Record<string, unknown>) ?? null,
    ((asRecord.data as Record<string, unknown>)?.data as Record<string, unknown>) ?? null,
  ].filter(Boolean) as Record<string, unknown>[];

  for (const candidate of candidates) {
    if (candidate && typeof candidate === "object") {
      if ((candidate as OrganisationDetail).organisationName || (candidate as OrganisationDetail).id) {
        return candidate as OrganisationDetail;
      }
    }
  }

  return null;
};

const indianDateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

const formatIndianDateTime = (value?: string) => {
  if (!value) return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "—" : `${indianDateTimeFormatter.format(parsed)} IST`;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getDisplayName = (org: OrganisationDetail | null) =>
  org?.organisationName || org?.name || org?.slug || "Organization";

export default function OrganizationDetailsPage() {
  const params = useParams<{ organizationId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const organizationId = params?.organizationId;
  const searchParamsString = searchParams.toString();
  const orgNameParam = searchParams.get("orgName");

  const [userForm, setUserForm] = useState<OrgUserForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "manager",
    status: "active",
  });
  const [userSubmitting, setUserSubmitting] = useState(false);
  const [userError, setUserError] = useState<string | null>(null);
  const [userSuccess, setUserSuccess] = useState<string | null>(null);

  const [organization, setOrganization] = useState<OrganisationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const initialTab = searchParams.get("tab") ?? "overview";
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!organizationId) return;

    async function fetchOrganization() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${ORGANISATIONS_ENDPOINT}/${encodeURIComponent(organizationId)}`, {
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        if (!res.ok) {
          throw new Error("Unable to fetch organization details");
        }
        const payload = await res.json();
        const org = extractOrganisationPayload(payload);
        if (!org) {
          throw new Error("Organization not found");
        }
        setOrganization(org);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load organization");
      } finally {
        setLoading(false);
      }
    }

    fetchOrganization();
  }, [organizationId]);

  const handleUserFieldChange = (field: keyof OrgUserForm, value: string) => {
    setUserForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleUserSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!organizationId) {
      setUserError("Organization ID missing. Please reload the page.");
      return;
    }

    setUserError(null);
    setUserSuccess(null);

    if (!userForm.firstName.trim() || !userForm.lastName.trim()) {
      setUserError("First name and last name are required.");
      return;
    }

    if (!EMAIL_REGEX.test(userForm.email.trim())) {
      setUserError("Enter a valid email address.");
      return;
    }

    setUserSubmitting(true);
    try {
      const payload: CreateUserPayload = {
        firstName: userForm.firstName.trim(),
        lastName: userForm.lastName.trim(),
        email: userForm.email.trim(),
        phone: userForm.phone.trim() || undefined,
        role: userForm.role,
        status: userForm.status,
        organisationId: organizationId,
      };

      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      const text = await response.text();
      let parsed: unknown = null;
      try {
        parsed = text ? JSON.parse(text) : null;
      } catch {
        parsed = null;
      }

      if (!response.ok) {
        const message =
          (parsed && typeof parsed === "object" && "message" in parsed
            ? String((parsed as Record<string, unknown>).message)
            : null) || "Failed to create user";
        throw new Error(message);
      }

      setUserSuccess("User created and linked to this organization.");
      setUserForm((prev) => ({
        ...prev,
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      }));
    } catch (error) {
      setUserError(error instanceof Error ? error.message : "Failed to create user");
    } finally {
      setUserSubmitting(false);
    }
  };

  const overviewStats = useMemo(() => {
    if (!organization) return [];
    return [
      {
        label: "Business Type",
        value: organization.typeOfBusiness || "Not specified",
        icon: Shield,
      },
      {
        label: "Website",
        value: organization.websiteUrl || "—",
        icon: Globe,
      },
      {
        label: "Support Email",
        value: organization.contactInfo?.email || "—",
        icon: Mail,
      },
      {
        label: "Created",
        value: formatIndianDateTime(organization.createdAt),
        icon: Activity,
      },
      {
        label: "Updated",
        value: formatIndianDateTime(organization.updatedAt),
        icon: Activity,
      },
      {
        label: "GSTIN/PAN",
        value: organization.gstinOrPan || "—",
        icon: ReceiptText,
      },
    ];
  }, [organization]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (!organizationId) return;

    const paramsCopy = new URLSearchParams(searchParamsString);
    paramsCopy.set("tab", value);
    const queryString = paramsCopy.toString();
    router.replace(
      `/system-admin/organizations/${encodeURIComponent(organizationId)}${queryString ? `?${queryString}` : ""}`,
      { scroll: false }
    );
  };

  const handleVisitSite = () => {
    if (!organization?.websiteUrl) return;
    const url = organization.websiteUrl.startsWith("http")
      ? organization.websiteUrl
      : `https://${organization.websiteUrl}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (!organization || !organizationId) return;
    if (orgNameParam) return;

    const paramsCopy = new URLSearchParams(searchParamsString);
    paramsCopy.set("orgName", getDisplayName(organization));
    const queryString = paramsCopy.toString();
    router.replace(
      `/system-admin/organizations/${encodeURIComponent(organizationId)}${queryString ? `?${queryString}` : ""}`,
      { scroll: false }
    );
  }, [organization, organizationId, router, orgNameParam, searchParamsString]);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <Button variant="ghost" size="sm" onClick={() => router.push("/system-admin/organizations")}
          className="text-gray-600 dark:text-gray-300 gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Organizations
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
              Organization Details
            </p>
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {getDisplayName(organization)}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              ID: {organization?.id || organizationId}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="border-gray-200 dark:border-[#1f2a3a]"
              disabled={!organization?.websiteUrl}
              onClick={handleVisitSite}
            >
              <Globe className="w-4 h-4 mr-2" /> Visit site
            </Button>
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
              Manage Access
            </Button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-gray-500">
          <Loader2 className="w-6 h-6 animate-spin text-emerald-500 mr-2" />
          Loading organization...
        </div>
      ) : error ? (
        <Card className="border-red-200 bg-red-50/60 dark:bg-red-950/20">
          <CardContent className="py-6 text-red-600">{error}</CardContent>
        </Card>
      ) : (
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
          <TabsList className="flex-wrap bg-gray-100/80 dark:bg-[#0f1520]">
            {ORGANIZATION_TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {overviewStats.map((stat) => (
                <Card key={stat.label} className="bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500">
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-gray-500">{stat.label}</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white break-all">
                        {stat.value || "—"}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-6 bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                  <Building className="w-5 h-5 text-emerald-500" /> Company Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                <div>
                  <p className="text-xs uppercase text-gray-400">Clerk Organization ID</p>
                  <p className="font-medium">{organization?.clerkOrganisationId || "—"}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-400">Owner Contact</p>
                  <p className="font-medium">{organization?.ownerDetails?.email || "—"}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-400">Terms of Service</p>
                  <p className="font-medium break-all">{organization?.termsOfServiceUrl || "—"}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-400">Privacy Policy</p>
                  <p className="font-medium break-all">{organization?.privacyPolicyUrl || "—"}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card className="bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-emerald-500" /> Users
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <UserPlus className="w-4 h-4 text-emerald-500" />
                  Create a user scoped to this organization.
                </div>

                {userError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-200">
                    {userError}
                  </div>
                )}
                {userSuccess && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-900/15 dark:text-emerald-100">
                    {userSuccess}
                  </div>
                )}

                <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleUserSubmit}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">First name</label>
                    <Input
                      value={userForm.firstName}
                      onChange={(event) => handleUserFieldChange("firstName", event.target.value)}
                      placeholder="Aanya"
                      autoComplete="given-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last name</label>
                    <Input
                      value={userForm.lastName}
                      onChange={(event) => handleUserFieldChange("lastName", event.target.value)}
                      placeholder="Shah"
                      autoComplete="family-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <MailPlus className="w-4 h-4 text-emerald-500" /> Work email
                    </label>
                    <Input
                      type="email"
                      value={userForm.email}
                      onChange={(event) => handleUserFieldChange("email", event.target.value)}
                      placeholder="user@company.com"
                      autoComplete="email"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone (optional)</label>
                    <Input
                      value={userForm.phone}
                      onChange={(event) => handleUserFieldChange("phone", event.target.value)}
                      placeholder="+91 90000 00000"
                      autoComplete="tel"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</label>
                    <Select value={userForm.role} onValueChange={(value) => handleUserFieldChange("role", value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent align="start">
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="user">Member</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                    <Select
                      value={userForm.status}
                      onValueChange={(value) => handleUserFieldChange("status", value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Set status" />
                      </SelectTrigger>
                      <SelectContent align="start">
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="border-gray-200 dark:border-[#1f2a3a]"
                      onClick={() => {
                        setUserForm({
                          firstName: "",
                          lastName: "",
                          email: "",
                          phone: "",
                          role: "manager",
                          status: "active",
                        });
                        setUserError(null);
                        setUserSuccess(null);
                      }}
                      disabled={userSubmitting}
                    >
                      Clear
                    </Button>
                    <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white" disabled={userSubmitting}>
                      {userSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                      Create user
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roles">
            <Card className="bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-500" /> Roles & Permissions
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-500 dark:text-gray-400">
                Display role assignments, permission sets, and audit history here.
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subscription">
            <Card className="bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-emerald-500" /> Subscription & Plans
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                <p>Plan ID: {organization?.activeSubscriptionId || "—"}</p>
                <p>Subscription metadata will be shown here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="audit">
            <Card className="bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-emerald-500" /> Audit Logs
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-500 dark:text-gray-400">
                Hook audit log entries here to provide visibility into organization changes.
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing">
            <Card className="bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ReceiptText className="w-5 h-5 text-emerald-500" /> Billing Info
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-500 dark:text-gray-400">
                Billing contacts, payment methods, and invoicing preferences will be displayed here.
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
