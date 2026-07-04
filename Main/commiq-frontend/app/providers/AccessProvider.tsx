"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  AuthSnapshot,
  PersistOptions,
  loadAuthSnapshot,
  persistAuthSnapshot,
  clearAuthSnapshot,
  AUTH_STORAGE_KEY,
} from "@/lib/auth/token-storage";

interface AccessContextValue {
  isReady: boolean;
  snapshot: AuthSnapshot | null;
  token?: string;
  userId?: string;
  role?: string;
  roles: string[];
  permissions: string[];
  features: string[];
  setToken: (token: string, options?: PersistOptions) => void;
  refresh: () => void;
  clear: () => void;
  hasRole: (roles: string | string[]) => boolean;
  hasPermission: (permissions: string | string[]) => boolean;
  hasFeature: (features: string | string[]) => boolean;
}

const AccessContext = createContext<AccessContextValue | undefined>(undefined);

function listHas(haystack: string[], needle: string | string[]): boolean {
  if (!haystack.length) return false;
  const normalizedHaystack = haystack.map((entry) => entry.toLowerCase());
  const targets = Array.isArray(needle) ? needle : [needle];
  return targets.some((item) => normalizedHaystack.includes(item.toLowerCase()));
}

export function AccessProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<AuthSnapshot | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = loadAuthSnapshot();
    setSnapshot(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    console.debug("[Access] Snapshot", snapshot);
  }, [ready, snapshot]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = (event: StorageEvent) => {
      if (event.key && event.key !== AUTH_STORAGE_KEY) return;

      try {
        const sessionArea = window.sessionStorage;
        const localArea = window.localStorage;
        if (
          event.storageArea &&
          event.storageArea !== sessionArea &&
          event.storageArea !== localArea
        ) {
          return;
        }
      } catch (error) {
        console.warn("[Access] Unable to inspect storage event", error);
      }

      const latest = loadAuthSnapshot();
      setSnapshot(latest);
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const setToken = useCallback((token: string, options?: PersistOptions) => {
    const stored = persistAuthSnapshot(token, options);
    setSnapshot(stored);
    setReady(true);
  }, []);

  const refresh = useCallback(() => {
    const stored = loadAuthSnapshot();
    setSnapshot(stored);
    setReady(true);
  }, []);

  const clear = useCallback(() => {
    clearAuthSnapshot();
    setSnapshot(null);
  }, []);

  const hasRole = useCallback(
    (rolesToCheck: string | string[]) => {
      const targets = Array.isArray(rolesToCheck) ? rolesToCheck : [rolesToCheck];
      if (snapshot?.roles?.length && listHas(snapshot.roles, targets)) {
        return true;
      }
      if (snapshot?.role) {
        return listHas([snapshot.role], targets);
      }
      return false;
    },
    [snapshot?.role, snapshot?.roles]
  );

  const hasPermission = useCallback(
    (permissionsToCheck: string | string[]) => {
      if (!snapshot?.permissions?.length) return false;
      return listHas(snapshot.permissions, permissionsToCheck);
    },
    [snapshot?.permissions]
  );

  const hasFeature = useCallback(
    (featuresToCheck: string | string[]) => {
      if (!snapshot?.features?.length) return false;
      return listHas(snapshot.features, featuresToCheck);
    },
    [snapshot?.features]
  );

  const value = useMemo<AccessContextValue>(() => {
    return {
      isReady: ready,
      snapshot,
      token: snapshot?.token,
      userId: snapshot?.userId,
      role: snapshot?.role,
      roles: snapshot?.roles ?? [],
      permissions: snapshot?.permissions ?? [],
      features: snapshot?.features ?? [],
      setToken,
      refresh,
      clear,
      hasRole,
      hasPermission,
      hasFeature,
    };
  }, [snapshot, ready, setToken, refresh, clear, hasRole, hasPermission, hasFeature]);

  return <AccessContext.Provider value={value}>{children}</AccessContext.Provider>;
}

export function useAccessControl(): AccessContextValue {
  const context = useContext(AccessContext);
  if (!context) {
    throw new Error("useAccessControl must be used within an AccessProvider");
  }
  return context;
}
