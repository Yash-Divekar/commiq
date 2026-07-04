// =============================================================================
// AUTH MODULE - MIDDLEWARE
// =============================================================================

import type { Request, Response, NextFunction } from "express";
import { errorResponse } from "../../lib/api-response.js";
import { authService, AuthError } from "./auth.service.js";
import type { ClerkJwtContext } from "./token.utils.js";
import { buildClerkJwtContext, extractBearerToken } from "./token.utils.js";

// Extend Express Request to include auth context
declare global {
  namespace Express {
    interface Request {
      authContext?: {
        type: "system" | "tenant";
        user: any;
        permissions: string[];
        organisationId?: string;
        token: ClerkJwtContext;
      };
    }
  }
}

/**
 * Middleware to identify and attach user context
 * Must be used after Clerk's requireAuth()
 */
export const attachAuthContext = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Fix for Clerk deprecation warning: use req.auth() if it's a function
    const authObj = (req as any).auth;
    const auth = typeof authObj === 'function' ? authObj() : authObj;

    const rawToken = extractBearerToken(req.headers.authorization as string | undefined);
    const tokenContext = buildClerkJwtContext(auth, rawToken);

    if (!tokenContext.userId) {
      return errorResponse(res, 401, "Unauthenticated", "AUTH_USER_MISSING");
    }

    const identifyOptions = tokenContext.organisationId
      ? { expectedOrgId: tokenContext.organisationId }
      : undefined;

    const { type, user, permissions } = await authService.identifyUser(
      tokenContext.userId,
      identifyOptions
    );

    req.authContext = {
      type,
      user,
      permissions,
      organisationId: type === "tenant" ? user.organisationId : undefined,
      token: tokenContext,
    };

    next();
  } catch (err: any) {
    if (err instanceof AuthError) {
      return errorResponse(res, err.status, err.message, err.code);
    }
    console.error("Auth context error:", err);
    return errorResponse(res, 500, "Authentication error", "AUTH_CONTEXT_ERROR");
  }
};

/**
 * Middleware to require specific permissions
 */
export const requirePermission = (...requiredPermissions: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.authContext) {
      return errorResponse(res, 401, "Auth context not found", "AUTH_CONTEXT_MISSING");
    }

    const hasPermission = requiredPermissions.some((p) =>
      req.authContext!.permissions.includes(p)
    );

    if (!hasPermission) {
      return errorResponse(
        res,
        403,
        "Forbidden: insufficient permissions",
        "PERMISSION_DENIED",
        { required: requiredPermissions }
      );
    }

    next();
  };
};

/**
 * Middleware to require ALL specified permissions
 */
export const requireAllPermissions = (...requiredPermissions: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.authContext) {
      return errorResponse(res, 401, "Auth context not found", "AUTH_CONTEXT_MISSING");
    }

    const hasAll = requiredPermissions.every((p) =>
      req.authContext!.permissions.includes(p)
    );

    if (!hasAll) {
      return errorResponse(
        res,
        403,
        "Forbidden: insufficient permissions",
        "PERMISSION_DENIED",
        {
          required: requiredPermissions,
          missing: requiredPermissions.filter(
            (p) => !req.authContext!.permissions.includes(p)
          ),
        }
      );
    }

    next();
  };
};

/**
 * Middleware to require system user (CommIQ staff)
 */
export const requireSystemUser = (req: Request, res: Response, next: NextFunction) => {
  if (!req.authContext || req.authContext.type !== "system") {
    return errorResponse(res, 403, "System access required", "SYSTEM_ACCESS_REQUIRED");
  }
  next();
};

/**
 * Middleware to require tenant user
 */
export const requireTenantUser = (req: Request, res: Response, next: NextFunction) => {
  if (!req.authContext || req.authContext.type !== "tenant") {
    return errorResponse(res, 403, "Tenant access required", "TENANT_ACCESS_REQUIRED");
  }
  next();
};

/**
 * Middleware to ensure user belongs to the organisation in the request
 */
export const requireOrgAccess = (orgIdParam: string = "organisationId") => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.authContext) {
      return errorResponse(res, 401, "Auth context not found", "AUTH_CONTEXT_MISSING");
    }

    // System users have access to all orgs
    if (req.authContext.type === "system") {
      return next();
    }

    const requestedOrgId = req.params[orgIdParam] || req.body[orgIdParam];

    if (requestedOrgId && req.authContext.organisationId !== requestedOrgId) {
      return errorResponse(res, 403, "Organisation access denied", "ORG_ACCESS_DENIED");
    }

    next();
  };
};
