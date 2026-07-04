"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building,
  CheckCircle2,
  ClipboardList,
  Globe,
  UploadCloud,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  StickyNote,
  Tags,
  User,
  Image as ImageIcon,
  FileImage,
  XCircle,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const STATUS_OPTIONS = [
  { label: "Active", value: "active" },
  { label: "Pending", value: "pending" },
  { label: "Suspended", value: "suspended" },
];

const BUSINESS_TYPES = [
  { label: "Retail", value: "retail" },
  { label: "Wholesale", value: "wholesale" },
  { label: "D2C", value: "d2c" },
  { label: "Marketplace", value: "marketplace" },
  { label: "Franchise", value: "franchise" },
  { label: "Other", value: "other" },
];

const BUSINESS_TYPE_FALLBACK = "__unspecified";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  organisationName: string;
  slug: string;
  status: string;
  typeOfBusiness: string;
  websiteUrl: string;
  privacyPolicyUrl: string;
  termsOfServiceUrl: string;
  contactEmail: string;
  contactPhone: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  tags: string;
  notes: string;
  gstinOrPan: string;
  logoFile: File | null;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

interface OrganisationLike {
  id?: string;
  organisationName?: string;
  name?: string;
  slug?: string;
  clerkOrganisationId?: string;
}

interface SuccessState {
  name: string;
  identifier?: string;
}

const INITIAL_FORM: FormState = {
  organisationName: "",
  slug: "",
  status: "pending",
  typeOfBusiness: "",
  websiteUrl: "",
  privacyPolicyUrl: "",
  termsOfServiceUrl: "",
  contactEmail: "",
  contactPhone: "",
  ownerName: "",
  ownerEmail: "",
  ownerPhone: "",
  tags: "",
  notes: "",
  gstinOrPan: "",
  logoFile: null,
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function extractOrganisationLike(payload: unknown): OrganisationLike | null {
  if (!payload || typeof payload !== "object") return null;
  const queue: unknown[] = [payload];
  const visited = new Set<unknown>();

  while (queue.length) {
    const current = queue.shift();
    if (!current || typeof current !== "object" || visited.has(current)) continue;
    visited.add(current);
    const record = current as Record<string, unknown>;

    if (
      record.organisationName ||
      record.name ||
      record.slug ||
      record.id ||
      record.clerkOrganisationId
    ) {
      return record as OrganisationLike;
    }

    const nestedKeys = ["data", "organisation", "organization", "result", "payload"];
    for (const key of nestedKeys) {
      if (record[key]) {
        queue.push(record[key] as unknown);
      }
    }
  }

  return null;
}

export default function CreateOrganizationPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [slugTouched, setSlugTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successState, setSuccessState] = useState<SuccessState | null>(null);

  const isSubmitDisabled = useMemo(() => isSubmitting, [isSubmitting]);

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleOrganizationNameChange = (value: string) => {
    setForm((prev) => {
      const next = { ...prev, organisationName: value };
      if (!slugTouched) {
        next.slug = slugify(value);
      }
      return next;
    });
  };

  const handleResetForm = () => {
    setForm(INITIAL_FORM);
    setSlugTouched(false);
    setErrors({});
    setServerError(null);
    setSuccessState(null);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.organisationName.trim();
    const trimmedEmail = form.contactEmail.trim();

    if (!trimmedName) {
      nextErrors.organisationName = "Organization name is required";
    }

    if (!trimmedEmail) {
      nextErrors.contactEmail = "Primary contact email is required";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.contactEmail = "Enter a valid email";
    }

    if (form.ownerEmail && form.ownerEmail.trim() && !EMAIL_REGEX.test(form.ownerEmail.trim())) {
      nextErrors.ownerEmail = "Enter a valid owner email";
    }

    const slugValue = (form.slug || slugify(form.organisationName)).trim();
    if (!slugValue) {
      nextErrors.slug = "Slug is required";
    }

    const urlCandidates: Array<{ field: keyof FormErrors; value: string; label: string }> = [
      { field: "websiteUrl", value: form.websiteUrl, label: "Website" },
      { field: "privacyPolicyUrl", value: form.privacyPolicyUrl, label: "Privacy policy" },
      { field: "termsOfServiceUrl", value: form.termsOfServiceUrl, label: "Terms of service" },
    ];

    for (const candidate of urlCandidates) {
      if (!candidate.value || !candidate.value.trim()) continue;
      const normalized = normalizeHttpUrl(candidate.value);
      try {
        new URL(normalized);
      } catch {
        nextErrors[candidate.field] = `Enter a valid ${candidate.label.toLowerCase()} URL` as string;
      }
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    setSuccessState(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      return;
    }

    const websiteValue = form.websiteUrl.trim() ? normalizeHttpUrl(form.websiteUrl) : "";
    const privacyPolicyValue = form.privacyPolicyUrl.trim()
      ? normalizeHttpUrl(form.privacyPolicyUrl)
      : "";
    const termsOfServiceValue = form.termsOfServiceUrl.trim()
      ? normalizeHttpUrl(form.termsOfServiceUrl)
      : "";

    setIsSubmitting(true);
    try {
      const slugValue = (form.slug || slugify(form.organisationName)).trim();
      const tags = form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

      const ownerName = form.ownerName.trim();
      const ownerEmail = form.ownerEmail.trim();
      const ownerPhone = form.ownerPhone.trim();
      const ownerDetails: Record<string, string> = {};
      if (ownerName) ownerDetails.name = ownerName;
      if (ownerEmail) ownerDetails.email = ownerEmail;
      if (ownerPhone) ownerDetails.phone = ownerPhone;
      const hasOwnerDetails = Object.keys(ownerDetails).length > 0;

      const metadata: Record<string, unknown> = {};
      if (tags.length) {
        metadata.tags = tags;
      }
      if (form.notes.trim()) {
        metadata.notes = form.notes.trim();
      }
      const hasMetadata = Object.keys(metadata).length > 0;

      const payload: Record<string, unknown> = {
        organisationName: form.organisationName.trim(),
        slug: slugValue,
        status: form.status || undefined,
        typeOfBusiness: form.typeOfBusiness || undefined,
        websiteUrl: websiteValue || undefined,
        privacyPolicyUrl: privacyPolicyValue || undefined,
        termsOfServiceUrl: termsOfServiceValue || undefined,
        contactInfo: {
          email: form.contactEmail.trim(),
          ...(form.contactPhone.trim() ? { phone: form.contactPhone.trim() } : {}),
        },
        ...(form.gstinOrPan.trim() ? { gstinOrPan: form.gstinOrPan.trim().toUpperCase() } : {}),
        ...(hasOwnerDetails ? { ownerDetails } : {}),
        ...(hasMetadata ? { metadata } : {}),
      };

      const formData = new FormData();
      for (const [key, value] of Object.entries(payload)) {
        if (value === undefined) continue;
        if (typeof value === "object" && value !== null) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, String(value));
        }
      }

      if (form.logoFile) {
        formData.append("logo", form.logoFile);
      }

      const response = await fetch("/api/organisations", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const rawText = await response.text();
      let parsed: unknown = null;
      try {
        parsed = rawText ? JSON.parse(rawText) : null;
      } catch {
        parsed = null;
      }

      if (!response.ok) {
        const message =
          (parsed && typeof parsed === "object" && "message" in parsed
            ? String((parsed as Record<string, unknown>).message)
            : null) || "Failed to create organization";
        throw new Error(message);
      }

      const created = extractOrganisationLike(parsed);
      setSuccessState({
        name: created?.organisationName || created?.name || form.organisationName.trim(),
        identifier: created?.id || created?.clerkOrganisationId || created?.slug || slugValue,
      });
      setForm(INITIAL_FORM);
      setSlugTouched(false);
      setErrors({});
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Unable to create organization");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleViewCreated = () => {
    if (!successState?.identifier) return;
    router.push(`/system-admin/organizations/${encodeURIComponent(successState.identifier)}`);
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#05090f] px-3 sm:px-4 lg:px-8 py-4 lg:py-8 space-y-6">
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/system-admin/organizations")}
          className="text-gray-600 dark:text-gray-300 gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Organizations
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-500 font-semibold mb-1">
            Launch a new workspace
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Create Organization
          </h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Capture the essentials, invite the core team, and hand over a clean, production-ready tenant experience.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="border-gray-200 dark:border-[#1f2a3a]" onClick={handleResetForm}>
            Reset form
          </Button>
          <Button
            className="bg-emerald-500 hover:bg-emerald-600 text-white"
            onClick={() => router.push("/system-admin/organizations")}
          >
            View directory
          </Button>
        </div>
      </div>

      {successState && (
        <Card className="border-emerald-200 bg-emerald-50/60 dark:bg-emerald-900/10">
          <CardContent className="py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-emerald-500/15 text-emerald-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide text-emerald-600 font-semibold">Organization created</p>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {successState.name}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  You can now assign roles, connect billing, and invite team members from the management console.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() => router.push("/system-admin/organizations")}
                className="border-emerald-200 text-emerald-700 dark:text-emerald-300"
              >
                Back to list
              </Button>
              <Button onClick={handleViewCreated} disabled={!successState.identifier}
                className="bg-emerald-500 hover:bg-emerald-600 text-white">
                Manage organization
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {serverError && (
        <div className="rounded-xl border border-red-200 bg-red-50/70 dark:bg-red-950/20 px-4 py-3 text-sm text-red-700 dark:text-red-300">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
        <Card className="bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
              <Building className="w-5 h-5 text-emerald-500" /> Organization blueprint
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-8" onSubmit={handleSubmit}>
              <section className="space-y-4">
                <header>
                  <p className="text-xs uppercase tracking-wide text-gray-400">Identity</p>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Foundational details</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Define how this tenant will appear across dashboards, invoices, and automation.
                  </p>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="organisationName" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" /> Organization name
                    </label>
                    <Input
                      id="organisationName"
                      placeholder="Acme Retail Pvt Ltd"
                      value={form.organisationName}
                      onChange={(event) => handleOrganizationNameChange(event.target.value)}
                      aria-invalid={Boolean(errors.organisationName)}
                    />
                    {errors.organisationName && (
                      <p className="text-xs text-red-500 mt-1">{errors.organisationName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="slug" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Tags className="w-4 h-4 text-emerald-500" /> URL slug
                    </label>
                    <Input
                      id="slug"
                      placeholder="acme-retail"
                      value={form.slug}
                      onChange={(event) => {
                        setSlugTouched(true);
                        handleFieldChange("slug", slugify(event.target.value));
                      }}
                      aria-invalid={Boolean(errors.slug)}
                    />
                    {errors.slug && <p className="text-xs text-red-500 mt-1">{errors.slug}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="logo" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-emerald-500" /> Company logo
                    </label>
                    <div className="rounded-xl border-2 border-dashed border-gray-200 dark:border-[#1f2a3a] bg-white/60 dark:bg-transparent p-4">
                      <input
                        id="logo"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(event) => {
                          const file = event.target.files?.[0] ?? null;
                          setForm((prev) => ({ ...prev, logoFile: file }));
                        }}
                      />
                      <label
                        htmlFor="logo"
                        className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-gray-100 dark:border-[#1f2a3a] bg-gray-50/70 dark:bg-[#111827] px-3 py-2 transition hover:border-emerald-400 hover:bg-white/80 dark:hover:border-emerald-500/50"
                      >
                        <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-200">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30">
                            <UploadCloud className="w-5 h-5" />
                          </span>
                          <div className="flex flex-col">
                            <span className="font-semibold">Upload logo</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, or SVG • up to 5 MB</span>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Browse</span>
                      </label>

                      {form.logoFile && (
                        <div className="mt-3 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-900/10 dark:text-emerald-200">
                          <div className="flex items-center gap-2">
                            <FileImage className="w-4 h-4" />
                            <span className="font-medium truncate max-w-[180px]" title={form.logoFile.name}>
                              {form.logoFile.name}
                            </span>
                            <span className="text-xs opacity-80">{Math.max(form.logoFile.size / 1024, 1).toFixed(0)} KB</span>
                          </div>
                          <button
                            type="button"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 dark:text-red-400"
                            onClick={() => setForm((prev) => ({ ...prev, logoFile: null }))}
                          >
                            <XCircle className="w-4 h-4" /> Remove
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Optional. Use a square or round mark for best rendering across dashboards and emails.</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                    <Select value={form.status} onValueChange={(value) => handleFieldChange("status", value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent align="start">
                        {STATUS_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Business type</label>
                    <Select
                      value={form.typeOfBusiness || BUSINESS_TYPE_FALLBACK}
                      onValueChange={(value) =>
                        handleFieldChange(
                          "typeOfBusiness",
                          value === BUSINESS_TYPE_FALLBACK ? "" : value
                        )
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Choose a profile" />
                      </SelectTrigger>
                      <SelectContent align="start">
                        <SelectItem value={BUSINESS_TYPE_FALLBACK}>Unspecified</SelectItem>
                        {BUSINESS_TYPES.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="website" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-emerald-500" /> Website
                    </label>
                    <Input
                      id="website"
                      placeholder="https://acme.co"
                      value={form.websiteUrl}
                      onChange={(event) => handleFieldChange("websiteUrl", event.target.value)}
                      aria-invalid={Boolean(errors.websiteUrl)}
                    />
                    {errors.websiteUrl && <p className="text-xs text-red-500 mt-1">{errors.websiteUrl}</p>}
                  </div>
                  <div>
                    <label htmlFor="privacyPolicyUrl" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-emerald-500" /> Privacy policy URL
                    </label>
                    <Input
                      id="privacyPolicyUrl"
                      placeholder="https://acme.co/privacy"
                      value={form.privacyPolicyUrl}
                      onChange={(event) => handleFieldChange("privacyPolicyUrl", event.target.value)}
                      aria-invalid={Boolean(errors.privacyPolicyUrl)}
                    />
                    {errors.privacyPolicyUrl && (
                      <p className="text-xs text-red-500 mt-1">{errors.privacyPolicyUrl}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="termsUrl" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-emerald-500" /> Terms of service URL
                    </label>
                    <Input
                      id="termsUrl"
                      placeholder="https://acme.co/terms"
                      value={form.termsOfServiceUrl}
                      onChange={(event) => handleFieldChange("termsOfServiceUrl", event.target.value)}
                      aria-invalid={Boolean(errors.termsOfServiceUrl)}
                    />
                    {errors.termsOfServiceUrl && (
                      <p className="text-xs text-red-500 mt-1">{errors.termsOfServiceUrl}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="gstinOrPan" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" /> GSTIN / PAN
                    </label>
                    <Input
                      id="gstinOrPan"
                      placeholder="27ABCDE1234F1Z5"
                      value={form.gstinOrPan}
                      onChange={(event) => handleFieldChange("gstinOrPan", event.target.value.toUpperCase())}
                    />
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <header>
                  <p className="text-xs uppercase tracking-wide text-gray-400">Contacts</p>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Operational reach</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Route notifications, invoices, and onboarding comms to the right people from day one.
                  </p>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contactEmail" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-emerald-500" /> Primary email
                    </label>
                    <Input
                      id="contactEmail"
                      placeholder="ops@acme.co"
                      value={form.contactEmail}
                      onChange={(event) => handleFieldChange("contactEmail", event.target.value)}
                      aria-invalid={Boolean(errors.contactEmail)}
                    />
                    {errors.contactEmail && <p className="text-xs text-red-500 mt-1">{errors.contactEmail}</p>}
                  </div>
                  <div>
                    <label htmlFor="contactPhone" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-500" /> Hotline (optional)
                    </label>
                    <Input
                      id="contactPhone"
                      placeholder="+91 98 7654 3210"
                      value={form.contactPhone}
                      onChange={(event) => handleFieldChange("contactPhone", event.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="ownerName" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <User className="w-4 h-4 text-emerald-500" /> Owner name
                    </label>
                    <Input
                      id="ownerName"
                      placeholder="Sana Merchant"
                      value={form.ownerName}
                      onChange={(event) => handleFieldChange("ownerName", event.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="ownerEmail" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-emerald-500" /> Owner email
                    </label>
                    <Input
                      id="ownerEmail"
                      placeholder="sana@acme.co"
                      value={form.ownerEmail}
                      onChange={(event) => handleFieldChange("ownerEmail", event.target.value)}
                      aria-invalid={Boolean(errors.ownerEmail)}
                    />
                    {errors.ownerEmail && <p className="text-xs text-red-500 mt-1">{errors.ownerEmail}</p>}
                  </div>
                  <div>
                    <label htmlFor="ownerPhone" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-500" /> Owner phone
                    </label>
                    <Input
                      id="ownerPhone"
                      placeholder="+91 90 1234 5678"
                      value={form.ownerPhone}
                      onChange={(event) => handleFieldChange("ownerPhone", event.target.value)}
                    />
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <header>
                  <p className="text-xs uppercase tracking-wide text-gray-400">Signals</p>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Metadata & context</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Give success teams and automation a head start with tags and onboarding notes.
                  </p>
                </header>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label htmlFor="tags" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Tags className="w-4 h-4 text-emerald-500" /> Launch tags
                    </label>
                    <Input
                      id="tags"
                      placeholder="beauty, premium, offline"
                      value={form.tags}
                      onChange={(event) => handleFieldChange("tags", event.target.value)}
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Separate tags with commas for smarter filtering.</p>
                  </div>
                  <div>
                    <label htmlFor="notes" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <StickyNote className="w-4 h-4 text-emerald-500" /> Notes for CSM team
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      className="w-full rounded-md border border-gray-200 dark:border-[#1f2a3a] bg-white/90 dark:bg-transparent px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      placeholder="Key integrations, SLAs, or go-live expectations"
                      value={form.notes}
                      onChange={(event) => handleFieldChange("notes", event.target.value)}
                    />
                  </div>
                </div>
              </section>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-gray-100 dark:border-[#1f2a3a]">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  We secure the token, generate the slug, and ping billing as soon as you hit create.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="border-gray-200 dark:border-[#1f2a3a]"
                    onClick={() => router.push("/system-admin/organizations")}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white" disabled={isSubmitDisabled}>
                    {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />} Create organization
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-linear-to-br from-emerald-500/10 via-emerald-500/5 to-transparent border-emerald-100 dark:border-[#1f2a3a]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                <ClipboardList className="w-5 h-5 text-emerald-500" /> Launch checklist
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-600 font-semibold border border-emerald-200">1</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Provision access</p>
                  <p>Assign a system admin and at least one finance contact before day zero.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-600 font-semibold border border-emerald-200">2</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Connect data pipes</p>
                  <p>Sync catalog, POS, or CRM feeds to light up the default dashboards.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-600 font-semibold border border-emerald-200">3</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Plan the first win</p>
                  <p>Drop a 30-day goal in the notes so CS can co-own the launch metric.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-[#0f1520] border-gray-100 dark:border-[#1f2a3a]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                <ClipboardList className="w-5 h-5 text-emerald-500" /> Governance snapshot
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-center justify-between">
                <span>Status</span>
                <span className="font-semibold text-gray-900 dark:text-white capitalize">{form.status || "pending"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Business type</span>
                <span className="font-semibold text-gray-900 dark:text-white">{form.typeOfBusiness || "Unassigned"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Primary contact</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {form.contactEmail ? form.contactEmail : "Not set"}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function normalizeHttpUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}