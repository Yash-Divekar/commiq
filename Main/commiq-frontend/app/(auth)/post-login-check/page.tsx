"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useSession } from "@clerk/nextjs";
import { useAccessControl } from "@/app/providers/AccessProvider";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function PostLoginCheckPage() {
  const [checking, setChecking] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();
  const { userId } = useAuth();
  const { session } = useSession();
  const { setToken } = useAccessControl();

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setChecking(true);
      setMessage(null);

      try {
        // Get stored organization
        const orgRaw = sessionStorage.getItem("selectedOrganization");
        if (!orgRaw) throw new Error("No organization selected");
        const org = JSON.parse(orgRaw);

        // Get Clerk user id from query param (or obtain via Clerk client SDK)
        const search = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
        const clerkIdFromQuery = search ? search.get("clerkId") : null;
        // Prefer clerkId from query, fall back to Clerk client SDK userId (if available)
        const clerkId = clerkIdFromQuery || userId || null;
        if (!clerkId) {
          // Wait for Clerk to populate userId (useAuth) or ensure your Clerk redirect includes clerkId
          setMessage("Waiting for Clerk user to be available...");
          // If userId is not yet available, don't treat this as a fatal error; wait until userId changes
          setChecking(false);
          return;
        }

        // call backend membership check
        const url = `${API_BASE}/api/v1/organizations/${org.id}/users/check-membership?clerkId=${encodeURIComponent(
          clerkId
        )}`;
        const res = await fetch(url, { method: "GET", headers: { "Content-Type": "application/json" } });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.message || res.statusText || "Membership check failed");
        }

        const body = await res.json();
        console.debug("[PostLogin] API response", body);
        const member = body?.data?.member;
        const tokenCandidate =
          body?.data?.token ||
          body?.data?.authToken ||
          body?.token ||
          body?.accessToken ||
          body?.data?.member?.token ||
          body?.data?.sessionToken;

        // Fallback: use Clerk session token if API doesn't return one
        let finalToken = tokenCandidate;
        if (!finalToken && session) {
          try {
            finalToken = await session.getToken();
            console.debug("[PostLogin] Using Clerk session token as fallback");
          } catch (e) {
            console.warn("[PostLogin] Failed to get Clerk token", e);
          }
        }

        console.debug("[PostLogin] Token candidate", finalToken ? "found" : "missing");

        if (finalToken) {
          const fallbackUserId = body?.data?.userId || member?.userId || member?.id || clerkId;
          setToken(finalToken, {
            fallbackUserId: fallbackUserId ?? undefined,
            metadata: {
              organizationId: org.id,
              member,
            },
          });

          // Determine redirect based on role
          const rawRole = member?.role || member?.roles?.[0] || "";
          console.debug("[PostLogin] Member role", rawRole);
          const isSystemAdmin = rawRole.toLowerCase() === "system_admin";
          router.push(isSystemAdmin ? "/system-admin" : "/overview");
        } else {
          console.warn("[Auth] Membership check succeeded but no token was returned.");
          setMessage("Membership check succeeded but no token was returned.");
        }

      } catch (err: any) {
        if (cancelled) return;
        setMessage(err?.message || "Post-login verification failed");
        // Clear stored org in case of repeated failure and redirect back to selection
        try { sessionStorage.removeItem("selectedOrganization"); } catch {}
        setTimeout(() => router.push("/select-organization"), 3000);
      } finally {
        if (!cancelled) {
          setChecking(false);
        }
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [router, session, setToken, userId]);

  return (
    <div className="mx-auto max-w-lg p-6">
      <h1 className="text-xl font-semibold mb-4">Checking access...</h1>
      {checking ? <p>Validating your organization membership...</p> : <p>{message}</p>}
    </div>
  );
}
