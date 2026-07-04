"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const API_VERIFY = 
  process.env.NEXT_PUBLIC_API_URL ? `${process.env.NEXT_PUBLIC_API_URL}/api/v1/organizations/verify` : "/api/v1/organizations/verify";

export default function SelectOrganizationPage() {
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!identifier) return setError("Please enter organization slug or name");

    setLoading(true);
    try {
      const url = `${API_VERIFY}?identifier=${encodeURIComponent(identifier)}`;
      const res = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || res.statusText || "Failed to verify");
      }

      const data = await res.json();
      // API returns org data directly in data.data with organisationId, organisationName, etc.
      const orgData = data?.data;
      if (!orgData?.organisationId && !orgData?.clerkOrganisationId) {
        throw new Error("Organization not found");
      }

      // Normalize the org object for downstream use
      const org = {
        id: orgData.organisationId || orgData.id,
        clerkId: orgData.clerkOrganisationId || orgData.clerkId,
        name: orgData.organisationName || orgData.name,
        ...orgData,
      };

      // store selected org in session storage then redirect to Clerk sign-in
      sessionStorage.setItem("selectedOrganization", JSON.stringify(org));

  // Redirect to Clerk sign-in page (we assume Clerk is integrated in app) - navigate to sign-in route
  // If you use Clerk hosted sign-in, change to that URL. Here we send user to the app sign-in page.
  router.push("/sign-in");
    } catch (err: any) {
      setError(err.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg p-6">
      <h1 className="text-2xl font-semibold mb-4">Select your organization</h1>
      <form onSubmit={handleVerify} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Organization slug or name</label>
          <input
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g. commiq"
          />
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Continue to Sign in"}
          </button>
        </div>
      </form>
    </div>
  );
}
