const AUTH_STORAGE_KEY = "commiq.auth";
const USER_ID_STORAGE_KEY = "commiq.userId";

type StorageKind = "session" | "local";

let sessionStorageRef: Storage | null | undefined;
let localStorageRef: Storage | null | undefined;

function getSessionStorage(): Storage | null {
  if (sessionStorageRef !== undefined) return sessionStorageRef;
  if (typeof window === "undefined") {
    sessionStorageRef = null;
    return sessionStorageRef;
  }
  try {
    sessionStorageRef = window.sessionStorage;
  } catch (error) {
    console.warn("[Auth] sessionStorage unavailable", error);
    sessionStorageRef = null;
  }
  return sessionStorageRef;
}

function getLocalStorage(): Storage | null {
  if (localStorageRef !== undefined) return localStorageRef;
  if (typeof window === "undefined") {
    localStorageRef = null;
    return localStorageRef;
  }
  try {
    localStorageRef = window.localStorage;
  } catch (error) {
    console.warn("[Auth] localStorage unavailable", error);
    localStorageRef = null;
  }
  return localStorageRef;
}

function getStorageByKind(kind: StorageKind): Storage | null {
  return kind === "local" ? getLocalStorage() : getSessionStorage();
}

type GlobalBase64 = {
  atob?: (value: string) => string;
  Buffer?: {
    from: (input: string, encoding: string) => {
      toString: (format: string) => string;
    };
  };
};

export interface AuthSnapshot {
  token: string;
  userId?: string;
  role?: string;
  roles: string[];
  permissions: string[];
  features: string[];
  issuedAt?: number;
  expiresAt?: number;
  claims?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

export interface PersistOptions {
  fallbackUserId?: string;
  metadata?: Record<string, unknown>;
  explicitClaims?: Partial<Pick<AuthSnapshot, "userId" | "roles" | "permissions" | "features" | "role" | "issuedAt" | "expiresAt">>;
  debug?: boolean;
}

const EMPTY_SNAPSHOT: AuthSnapshot = {
  token: "",
  userId: undefined,
  role: undefined,
  roles: [],
  permissions: [],
  features: [],
  issuedAt: undefined,
  expiresAt: undefined,
  claims: undefined,
  metadata: undefined,
};

function safeAtob(value: string): string {
  if (typeof window !== "undefined" && typeof window.atob === "function") {
    return window.atob(value);
  }
  const globalRef = globalThis as GlobalBase64;
  if (globalRef.atob) {
    return globalRef.atob(value);
  }
  if (globalRef.Buffer) {
    return globalRef.Buffer.from(value, "base64").toString("binary");
  }
  throw new Error("No base64 decoder available");
}

function decodeJwt(token: string): Record<string, unknown> | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      safeAtob(normalized)
        .split("")
        .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.warn("[Auth] Failed to decode token", error);
    return null;
  }
}

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((entry) => String(entry)).filter(Boolean);
  }
  if (typeof value === "string" && value.trim().length > 0) {
    return value.split(",").map((part) => part.trim()).filter(Boolean);
  }
  return [];
}

function pickUserId(claims: Record<string, unknown> | null, fallback?: string): string | undefined {
  if (!claims) return fallback;
  const possibleKeys = ["user_id", "userId", "uid", "sub", "id", "subject"];
  for (const key of possibleKeys) {
    const value = claims[key];
    if (typeof value === "string" && value.trim().length > 0) {
      return value;
    }
  }
  if (typeof fallback === "string" && fallback.trim().length > 0) {
    return fallback;
  }
  return undefined;
}

function extractFromOrg<T = unknown>(claims: Record<string, unknown> | null, key: string): T | undefined {
  const org = claims?.o;
  if (!org || typeof org !== "object") return undefined;
  const value = (org as Record<string, unknown>)[key];
  return value as T | undefined;
}

function pickRoles(claims: Record<string, unknown> | null, explicit?: string[] | string): string[] {
  if (explicit) {
    const normalized = toStringArray(explicit);
    if (normalized.length) {
      return normalized;
    }
  }
  if (!claims) return [];
  const roleKeys = ["roles", "role", "orgRole", "rle", "rls", "rol"];
  for (const key of roleKeys) {
    const value = claims[key];
    const parsed = toStringArray(value);
    if (parsed.length) return parsed;
  }
  const nested = extractFromOrg<string | string[]>(claims, "rol") || extractFromOrg(claims, "role");
  const nestedParsed = toStringArray(nested);
  if (nestedParsed.length) return nestedParsed;
  return [];
}

function pickPermissions(claims: Record<string, unknown> | null, explicit?: string[] | string): string[] {
  if (explicit) {
    const normalized = toStringArray(explicit);
    if (normalized.length) {
      return normalized;
    }
  }
  if (!claims) return [];
  const permissionKeys = ["permissions", "per", "perms", "scopes", "orgPermissions", "perm"];
  for (const key of permissionKeys) {
    const value = claims[key];
    const parsed = toStringArray(value);
    if (parsed.length) return parsed;
  }
  const nested = extractFromOrg<string | string[]>(claims, "per");
  const nestedParsed = toStringArray(nested);
  if (nestedParsed.length) return nestedParsed;
  return [];
}

function pickFeatures(claims: Record<string, unknown> | null, explicit?: string[] | string): string[] {
  if (explicit) {
    const normalized = toStringArray(explicit);
    if (normalized.length) {
      return normalized;
    }
  }
  if (!claims) return [];
  const featureKeys = ["features", "feat", "ftr", "orgFeatures", "fea"]; // extend as needed
  for (const key of featureKeys) {
    const value = claims[key];
    const parsed = toStringArray(value);
    if (parsed.length) return parsed;
  }
  const nested = extractFromOrg<string | string[]>(claims, "fea");
  const nestedParsed = toStringArray(nested);
  if (nestedParsed.length) return nestedParsed;
  return [];
}

function selectPrimaryRole(roles: string[], claims: Record<string, unknown> | null): string | undefined {
  if (roles.length > 0) {
    return roles[0];
  }
  const fallback = claims?.role;
  if (typeof fallback === "string" && fallback.trim()) {
    return fallback;
  }
  return undefined;
}

function pickTimestamp(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

function buildSnapshotInternal(token: string, options?: PersistOptions): AuthSnapshot {
  if (!token) return { ...EMPTY_SNAPSHOT };
  const claims = decodeJwt(token);
  const explicit = options?.explicitClaims;

  const roles = pickRoles(claims, explicit?.roles ?? explicit?.role);
  const permissions = pickPermissions(claims, explicit?.permissions);
  const features = pickFeatures(claims, explicit?.features);
  const userId = explicit?.userId || pickUserId(claims, options?.fallbackUserId);
  const issuedAt = pickTimestamp(claims?.iat ?? explicit?.issuedAt);
  const expiresAt = pickTimestamp(claims?.exp ?? explicit?.expiresAt);

  return {
    token,
    userId,
    role: explicit?.role || selectPrimaryRole(roles, claims),
    roles,
    permissions,
    features,
    issuedAt,
    expiresAt,
    claims: claims || undefined,
    metadata: options?.metadata,
  };
}

function writeSnapshotToStorage(snapshot: AuthSnapshot) {
  if (typeof window === "undefined") return;

  const storages = [getStorageByKind("session"), getStorageByKind("local")];
  if (!storages.some(Boolean)) return;

  const serialized = JSON.stringify(snapshot);

  for (const storage of storages) {
    if (!storage) continue;
    try {
      storage.setItem(AUTH_STORAGE_KEY, serialized);
      if (snapshot.userId) {
        storage.setItem(USER_ID_STORAGE_KEY, snapshot.userId);
      } else {
        storage.removeItem(USER_ID_STORAGE_KEY);
      }
    } catch (error) {
      console.warn("[Auth] Failed to persist auth snapshot", error);
    }
  }
}

export function loadAuthSnapshot(): AuthSnapshot | null {
  if (typeof window === "undefined") return null;

  const session = getStorageByKind("session");
  const local = getStorageByKind("local");

  try {
    let raw: string | null = null;
    let source: StorageKind | null = null;

    if (session) {
      raw = session.getItem(AUTH_STORAGE_KEY);
      console.debug("[Auth] Raw sessionStorage", raw ? "found" : "empty");
      if (raw) {
        source = "session";
      }
    }

    if (!raw && local) {
      raw = local.getItem(AUTH_STORAGE_KEY);
      console.debug("[Auth] Raw localStorage", raw ? "found" : "empty");
      if (raw) {
        source = "local";
      }
    }

    if (!raw) return null;

    const stored = JSON.parse(raw) as AuthSnapshot;
    if (!stored?.token) {
      console.debug("[Auth] Stored snapshot has no token", stored);
      return stored;
    }

    const normalized = buildSnapshotInternal(stored.token, {
      fallbackUserId: stored.userId,
      metadata: stored.metadata,
    });

    if (source === "local" && session) {
      try {
        session.setItem(AUTH_STORAGE_KEY, raw);
        if (stored.userId) {
          session.setItem(USER_ID_STORAGE_KEY, stored.userId);
        } else {
          session.removeItem(USER_ID_STORAGE_KEY);
        }
      } catch (rehydrationError) {
        console.warn("[Auth] Failed to rehydrate sessionStorage from localStorage", rehydrationError);
      }
    }

    console.debug("[Auth] Normalized snapshot", {
      role: normalized.role,
      roles: normalized.roles,
      permissions: normalized.permissions?.length,
      features: normalized.features,
    });

    return normalized;
  } catch (error) {
    console.warn("[Auth] Failed to load auth snapshot", error);
    return null;
  }
}

export function persistAuthSnapshot(token: string, options?: PersistOptions): AuthSnapshot {
  const snapshot = buildSnapshotInternal(token, options);
  if (snapshot.token) {
    writeSnapshotToStorage(snapshot);
  } else {
    clearAuthSnapshot();
  }
  const shouldDebug = options?.debug ?? process.env.NODE_ENV !== "production";
  if (shouldDebug) {
    console.debug("[Auth] Stored token snapshot", {
      userId: snapshot.userId,
      role: snapshot.role,
      roles: snapshot.roles,
      permissions: snapshot.permissions,
      features: snapshot.features,
      issuedAt: snapshot.issuedAt,
      expiresAt: snapshot.expiresAt,
      metadata: snapshot.metadata,
    });
    if (snapshot.claims) {
      console.debug("[Auth] Token claims", snapshot.claims);
    }
  }
  return snapshot;
}

export function buildSnapshotFromToken(token: string, options?: PersistOptions): AuthSnapshot {
  return buildSnapshotInternal(token, options);
}

export function clearAuthSnapshot() {
  if (typeof window === "undefined") return;
  const storages = [getStorageByKind("session"), getStorageByKind("local")];
  if (!storages.some(Boolean)) return;
  for (const storage of storages) {
    if (!storage) continue;
    try {
      storage.removeItem(AUTH_STORAGE_KEY);
      storage.removeItem(USER_ID_STORAGE_KEY);
    } catch (error) {
      console.warn("[Auth] Failed to clear auth snapshot", error);
    }
  }
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  const storages = [getStorageByKind("session"), getStorageByKind("local")];
  for (const storage of storages) {
    if (!storage) continue;
    try {
      const raw = storage.getItem(AUTH_STORAGE_KEY);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as AuthSnapshot;
      if (parsed.token) {
        return parsed.token;
      }
    } catch {
      continue;
    }
  }
  return null;
}

export { AUTH_STORAGE_KEY, USER_ID_STORAGE_KEY };
