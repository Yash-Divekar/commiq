export interface ClerkJwtContext {
  rawToken?: string | undefined;
  userId?: string | undefined;
  organisationId?: string | undefined;
  permissions: string[];
  roles: string[];
  features: string[];
  sessionId?: string | undefined;
  issuedAt?: number | undefined;
  expiresAt?: number | undefined;
  audience?: string | string[] | undefined;
  issuer?: string | undefined;
  claims: Record<string, any>;
}

const toArray = (value: unknown): string[] => {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.filter(Boolean).map((item) => String(item));
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean);
  }

  return [];
};

const resolveOrganisationId = (claims: Record<string, any>, auth: any): string | undefined => {
  return (
    auth?.orgId ??
    claims?.org_id ??
    claims?.orgId ??
    claims?.organization_id ??
    claims?.organizationId ??
    claims?.o?.id ??
    claims?.org?.id
  );
};

export const buildClerkJwtContext = (auth: any, rawToken?: string): ClerkJwtContext => {
  const claims = auth?.sessionClaims ?? auth?.claims ?? {};

  return {
    rawToken,
    userId: auth?.userId ?? claims?.sub,
    organisationId: resolveOrganisationId(claims, auth),
    permissions: toArray(claims?.o?.per ?? claims?.permissions),
    roles: toArray(claims?.o?.rol ?? claims?.rol ?? claims?.roles),
    features: toArray(claims?.fea ?? claims?.features),
    sessionId: auth?.sessionId ?? claims?.sid,
    issuedAt: claims?.iat,
    expiresAt: claims?.exp,
    audience: claims?.azp ?? claims?.aud,
    issuer: claims?.iss,
    claims,
  };
};

export const extractBearerToken = (headerValue?: string | null): string | undefined => {
  if (!headerValue) {
    return undefined;
  }

  const match = headerValue.match(/^Bearer\s+(.*)$/i);
  return match ? match[1]?.trim() : undefined;
};
