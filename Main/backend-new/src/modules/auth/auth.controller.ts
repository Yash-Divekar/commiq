// =============================================================================
// AUTH MODULE - CONTROLLER
// =============================================================================

import type { Request, Response } from "express";
import { successResponse, errorResponse } from "../../lib/api-response.js";
import { authService } from "./auth.service.js";

export const getAuthContext = async (req: Request, res: Response) => {
  try {
    if (!req.authContext) {
      return errorResponse(res, 401, "Not authenticated", "AUTH_CONTEXT_MISSING");
    }

    return successResponse(res, "Authenticated context resolved", {
      type: req.authContext.type,
      user: req.authContext.user,
      permissions: req.authContext.permissions,
      organisationId: req.authContext.organisationId,
      token: req.authContext.token,
    });
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      500,
      err.message ?? "Failed to get auth context",
      "AUTH_CONTEXT_UNAVAILABLE"
    );
  }
};

export const checkPermission = async (req: Request, res: Response) => {
  try {
    const { permission } = req.params;

    if (!permission) {
      return errorResponse(res, 400, "Permission parameter is required", "PERMISSION_REQUIRED");
    }

    if (!req.authContext) {
      return errorResponse(res, 401, "Not authenticated", "AUTH_CONTEXT_MISSING");
    }

    const hasPermission = req.authContext.permissions.includes(permission);

    return successResponse(res, "Permission check complete", { permission, hasPermission });
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      500,
      err.message ?? "Failed to check permission",
      "PERMISSION_CHECK_FAILED"
    );
  }
};

export const syncSystemUser = async (req: Request, res: Response) => {
  try {
    const auth = (req as any).auth;
    const clerkUserId = auth?.userId;

    if (!clerkUserId) {
      return errorResponse(res, 401, "Unauthenticated", "AUTH_USER_MISSING");
    }

    const { email, firstName, lastName, systemRoleId } = req.body;

    if (!email || !systemRoleId) {
      return errorResponse(
        res,
        400,
        "email and systemRoleId are required",
        "SYSTEM_USER_SYNC_VALIDATION"
      );
    }

    const systemUser = await authService.syncSystemUser({
      clerkUserId,
      email,
      firstName,
      lastName,
      systemRoleId,
    });

    return successResponse(res, "System user synced", systemUser);
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      400,
      err.message ?? "Failed to sync system user",
      "SYSTEM_USER_SYNC_FAILED"
    );
  }
};
