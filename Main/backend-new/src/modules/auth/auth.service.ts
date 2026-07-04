// =============================================================================
// AUTH MODULE - SERVICE
// =============================================================================

import { db } from "../../repositories/index.js";

export class AuthError extends Error {
  code: string;
  status: number;

  constructor(code: string, message: string, status: number) {
    super(message);
    this.code = code;
    this.status = status;
    this.name = "AuthError";
  }
}

export class AuthService {
  /**
   * Identify user type (system or tenant) from Clerk userId
   */
  async identifyUser(
    clerkUserId: string,
    options?: { expectedOrgId?: string }
  ): Promise<{
    type: "system" | "tenant";
    user: any;
    permissions: string[];
  }> {
    // Check if system user first
    const systemUser = await db.systemUser.findUnique(
      { clerkUserId },
      {
        systemRole: {
          include: {
            systemRolePermissions: {
              include: { permission: true },
            },
          },
        },
      }
    );

    if (systemUser) {
      const permissions = systemUser.systemRole.systemRolePermissions.map(
        (rp: any) => rp.permission.name
      );
      return { type: "system", user: systemUser, permissions };
    }

    // Check tenant user
    const user = await db.user.findUnique(
      { clerkUserId },
      {
        organisation: true,
        userRoles: {
          include: {
            role: {
              include: {
                rolePermissions: {
                  include: { permission: true },
                },
              },
            },
          },
        },
      }
    );

    if (user) {
      if (options?.expectedOrgId) {
        const orgMatches = [
          user.organisationId,
          user.organisation?.id,
          user.organisation?.clerkOrganisationId,
        ]
          .filter(Boolean)
          .some((orgId) => orgId === options.expectedOrgId);

        if (!orgMatches) {
          throw new AuthError(
            "ORG_MISMATCH",
            "Organisation in token does not match user organisation",
            403
          );
        }
      }

      // Flatten all permissions from all roles
      const permissions = user.userRoles.flatMap((ur: any) =>
        ur.role.rolePermissions.map((rp: any) => rp.permission.name)
      );
      // Dedupe
      const uniquePermissions = [...new Set(permissions)] as string[];
      return { type: "tenant", user, permissions: uniquePermissions };
    }

    throw new AuthError("USER_NOT_FOUND", "User not found in CommIQ", 404);
  }

  /**
   * Check if user has a specific permission
   */
  async hasPermission(clerkUserId: string, permission: string): Promise<boolean> {
    const { permissions } = await this.identifyUser(clerkUserId);
    return permissions.includes(permission);
  }

  /**
   * Check if user has any of the specified permissions
   */
  async hasAnyPermission(clerkUserId: string, requiredPermissions: string[]): Promise<boolean> {
    const { permissions } = await this.identifyUser(clerkUserId);
    return requiredPermissions.some((p) => permissions.includes(p));
  }

  /**
   * Check if user has all of the specified permissions
   */
  async hasAllPermissions(clerkUserId: string, requiredPermissions: string[]): Promise<boolean> {
    const { permissions } = await this.identifyUser(clerkUserId);
    return requiredPermissions.every((p) => permissions.includes(p));
  }

  /**
   * Get system user by Clerk ID
   */
  async getSystemUser(clerkUserId: string) {
    return db.systemUser.findUnique(
      { clerkUserId },
      {
        systemRole: {
          include: {
            systemRolePermissions: {
              include: { permission: true },
            },
          },
        },
      }
    );
  }

  /**
   * Sync system user from Clerk
   */
  async syncSystemUser(data: {
    clerkUserId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    systemRoleId: string;
  }) {
    const existing = await db.systemUser.findUnique({ clerkUserId: data.clerkUserId });

    if (existing) {
      return db.systemUser.update(existing.id, data);
    }

    return db.systemUser.create(data);
  }
}

export const authService = new AuthService();
