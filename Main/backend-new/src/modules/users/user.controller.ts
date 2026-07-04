// =============================================================================
// USER MODULE - CONTROLLER
// =============================================================================

import type { Request, Response } from "express";
import { successResponse, errorResponse } from "../../lib/api-response.js";
import { db } from "../../repositories/index.js"; // Only for organisation check if needed, but ideally should use OrgService
import { buildClerkJwtContext, extractBearerToken } from "../auth/token.utils.js";
import { userService } from "./user.service.js";
import { CreateUserSchema, UpdateUserSchema } from "./user.contract.js";

export const syncUser = async (req: Request, res: Response) => {
  try {
    const auth = (req as any).auth;
    const rawToken = extractBearerToken(req.headers.authorization as string | undefined);
    const tokenContext = buildClerkJwtContext(auth, rawToken);

    if (!tokenContext.userId) {
      return errorResponse(res, 401, "Unauthenticated", "AUTH_USER_MISSING");
    }

    const body = req.body;
    const sessionClaims = auth?.sessionClaims ?? {};
    const authMethods = Array.isArray(sessionClaims.authentication_methods)
      ? sessionClaims.authentication_methods
      : [];
    const primaryMethod = authMethods[0];

    const providerFromSession =
      primaryMethod?.strategy ?? primaryMethod?.type ?? sessionClaims?.provider;

    const authProvider =
      body.authProvider ?? body.identityProvider ?? providerFromSession ?? "email_password";

    const authIdentities =
      body.authIdentities ?? body.identities ?? sessionClaims?.external_accounts ?? undefined;

    const organisationClerkId = tokenContext.organisationId ?? body.organisationId;

    if (!organisationClerkId) {
      return errorResponse(
        res,
        400,
        "Organisation context missing in token",
        "ORG_CONTEXT_MISSING"
      );
    }

    // Ideally use OrganisationService here
    const organisation = await db.organisation.findUnique({ clerkOrganisationId: organisationClerkId });

    if (!organisation) {
      return errorResponse(
        res,
        404,
        "Organisation not registered in CommIQ",
        "ORG_NOT_FOUND",
        { clerkOrganisationId: organisationClerkId }
      );
    }

    // Construct payload
    const payload = {
      clerkUserId: tokenContext.userId,
      email: body.email,
      phoneNumber: body.phoneNumber,
      firstName: body.firstName,
      lastName: body.lastName,
      organisationId: organisation.id,
      whatsappNumber: body.whatsappNumber,
      gender: body.gender,
      dob: body.dob ? new Date(body.dob) : undefined,
      authProvider,
      authIdentities: authIdentities !== undefined ? authIdentities : undefined,
    };

    // Validate with Zod
    const validation = CreateUserSchema.safeParse(payload);

    if (!validation.success) {
      return errorResponse(res, 400, "Validation failed", "VALIDATION_ERROR", validation.error.format());
    }

    const user = await userService.syncFromClerk(validation.data);

    return successResponse(res, "User synced", user, {
      meta: {
        organisationId: organisation.id,
        clerkOrganisationId: organisation.clerkOrganisationId,
      },
    });
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      400,
      err.message ?? "Failed to sync user",
      "USER_SYNC_FAILED"
    );
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    if (!req.authContext) {
      return errorResponse(res, 401, "Unauthenticated", "AUTH_CONTEXT_MISSING");
    }

    return successResponse(res, "User profile", {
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
      err.message ?? "Failed to fetch user",
      "USER_FETCH_FAILED"
    );
  }
};

export const getUsersByOrganisation = async (req: Request, res: Response) => {
  try {
    const { organisationId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = Math.min(parseInt(req.query.pageSize as string) || 10, 100);
    const search = req.query.search as string;
    const roleId = req.query.roleId as string;

    if (!organisationId) {
      return errorResponse(res, 400, "Organisation ID is required", "ORG_ID_REQUIRED");
    }

    const result = await userService.getPaginatedUsers(organisationId, {
      page,
      pageSize,
      search,
      roleId,
    });

    // Transform response to match frontend expectations
    return successResponse(res, "Users fetched successfully", {
      users: result.data,
      pagination: result.meta,
    });
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      500,
      err.message ?? "Failed to fetch users",
      "ORG_USERS_FETCH_FAILED"
    );
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const organisationId = req.authContext?.organisationId;

    if (!id) {
      return errorResponse(res, 400, "User ID is required", "USER_ID_REQUIRED");
    }

    const user = await userService.getUserDetails(id);

    if (!user) {
      return errorResponse(res, 404, "User not found", "USER_NOT_FOUND");
    }

    // Verify user belongs to the same organisation (unless system admin)
    if (req.authContext?.type !== "system" && user.organisationId !== organisationId) {
      return errorResponse(res, 403, "Access denied", "ACCESS_DENIED");
    }

    // Extract permissions
    const permissions = user.userRoles?.flatMap((ur: any) =>
      ur.role.rolePermissions?.map((rp: any) => rp.permission.name) || []
    ) || [];

    const uniquePermissions = [...new Set(permissions)];

    return successResponse(res, "User fetched successfully", {
      ...user,
      permissions: uniquePermissions,
    });
  } catch (err: any) {
    console.error(err);
    return errorResponse(res, 500, err.message ?? "Failed to fetch user", "USER_FETCH_FAILED");
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const organisationId = req.authContext?.organisationId;
    const currentUserId = req.authContext?.user?.id;

    if (!id) {
      return errorResponse(res, 400, "User ID is required", "USER_ID_REQUIRED");
    }

    // Validate Body
    const validation = UpdateUserSchema.safeParse(req.body);
    if (!validation.success) {
      return errorResponse(res, 400, "Validation failed", "VALIDATION_ERROR", validation.error.format());
    }

    const user = await userService.findById(id);

    if (!user) {
      return errorResponse(res, 404, "User not found", "USER_NOT_FOUND");
    }

    // Users can update their own profile, or admins can update any user in their org
    const isSelf = currentUserId === id;
    const isSameOrg = user.organisationId === organisationId;

    if (!isSelf && !isSameOrg) {
      return errorResponse(res, 403, "Access denied", "ACCESS_DENIED");
    }

    const updatedUser = await userService.updateProfile(id, validation.data);

    return successResponse(res, "User updated successfully", updatedUser);
  } catch (err: any) {
    console.error(err);
    return errorResponse(res, 400, err.message ?? "Failed to update user", "USER_UPDATE_FAILED");
  }
};

export const removeUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const organisationId = req.authContext?.organisationId;

    if (!id) {
      return errorResponse(res, 400, "User ID is required", "USER_ID_REQUIRED");
    }

    if (!organisationId) {
      return errorResponse(res, 400, "Organisation ID is required", "ORG_ID_REQUIRED");
    }

    // Check if user can be removed
    const { canRemove, reason } = await userService.canRemoveUser(id, organisationId);

    if (!canRemove) {
      return errorResponse(res, 400, reason || "Cannot remove user", "USER_REMOVE_FAILED");
    }

    await userService.removeFromOrganisation(id, organisationId);

    res.status(204).send();
  } catch (err: any) {
    console.error(err);
    return errorResponse(res, 400, err.message ?? "Failed to remove user", "USER_REMOVE_FAILED");
  }
};

export const getUserStats = async (req: Request, res: Response) => {
  try {
    const { organisationId } = req.params;

    if (!organisationId) {
      return errorResponse(res, 400, "Organisation ID is required", "ORG_ID_REQUIRED");
    }

    const stats = await userService.getOrganisationUserStats(organisationId);

    return successResponse(res, "User statistics fetched successfully", stats);
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      500,
      err.message ?? "Failed to fetch user statistics",
      "STATS_FETCH_FAILED"
    );
  }
};

export const checkCanRemoveUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const organisationId = req.authContext?.organisationId;

    if (!id) {
      return errorResponse(res, 400, "User ID is required", "USER_ID_REQUIRED");
    }

    if (!organisationId) {
      return errorResponse(res, 400, "Organisation ID is required", "ORG_ID_REQUIRED");
    }

    const result = await userService.canRemoveUser(id, organisationId);

    return successResponse(res, "Check completed", result);
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      500,
      err.message ?? "Failed to check removal status",
      "CHECK_FAILED"
    );
  }
};

export const getUserActivity = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const organisationId = req.authContext?.organisationId;
    const limit = parseInt(req.query.limit as string) || 20;

    if (!id) {
      return errorResponse(res, 400, "User ID is required", "USER_ID_REQUIRED");
    }

    const user = await userService.findById(id);

    if (!user) {
      return errorResponse(res, 404, "User not found", "USER_NOT_FOUND");
    }

    // Verify user belongs to the same organisation (unless system admin)
    if (req.authContext?.type !== "system" && user.organisationId !== organisationId) {
      return errorResponse(res, 403, "Access denied", "ACCESS_DENIED");
    }

    // For now, return mock activity data
    // TODO: Implement actual activity logging system
    const mockActivity = [
      {
        id: "1",
        type: "login",
        description: "User logged in",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        ipAddress: "192.168.1.1",
        metadata: {},
      },
      {
        id: "2",
        type: "profile_update",
        description: "Updated profile information",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        metadata: { fields: ["phoneNumber"] },
      },
    ].slice(0, limit);

    return successResponse(res, "Activity fetched successfully", mockActivity);
  } catch (err: any) {
    console.error(err);
    return errorResponse(res, 500, err.message ?? "Failed to fetch activity", "ACTIVITY_FETCH_FAILED");
  }
};
