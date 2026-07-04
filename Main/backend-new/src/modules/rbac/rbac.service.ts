// =============================================================================
// RBAC MODULE - SERVICE
// =============================================================================

import { db } from "../../repositories/index.js";
import { clerkClient } from "@clerk/express";

export class RbacService {
  // ===========================================================================
  // PERMISSIONS
  // ===========================================================================

  async createPermission(data: {
    name: string;
    displayName: string;
    description?: string;
    scope: "SYSTEM" | "ORGANISATION";
    module: string;
  }) {
    return db.permission.create(data);
  }

  async getPermissions(scope?: "SYSTEM" | "ORGANISATION") {
    return db.permission.findMany({
      where: scope ? { scope, isActive: true } : { isActive: true },
      orderBy: { module: "asc" },
    });
  }

  async getPermissionsByModule(module: string) {
    return db.permission.findMany({
      where: { module, isActive: true },
    });
  }

  async updatePermission(id: string, data: Partial<{
    displayName: string;
    description: string;
    isActive: boolean;
  }>) {
    return db.permission.update(id, data);
  }

  // ===========================================================================
  // ROLES
  // ===========================================================================

  async createRole(data: {
    name: string;
    displayName?: string;
    description?: string;
    level?: number;
    isSystem?: boolean;
    isSoft?: boolean;
    organisationId?: string;
  }) {
    return db.role.create(data);
  }

  async getSystemRoles() {
    return db.role.findMany({
      where: { isSystem: true, organisationId: null },
      include: {
        rolePermissions: { include: { permission: true } },
      },
      orderBy: { level: "asc" },
    });
  }

  async getOrganisationRoles(organisationId: string, includeSoft = false) {
    const where: Record<string, any> = {
      OR: [
        { isSystem: true, organisationId: null }, // Global system roles
        { organisationId }, // Org-specific roles
      ],
    };

    if (!includeSoft) {
      where.isSoft = false;
    }

    return db.role.findMany({
      where,
      include: {
        rolePermissions: { include: { permission: true } },
      },
      orderBy: { level: "asc" },
    });
  }

  async getRoleById(id: string) {
    return db.role.findById(id, {
      rolePermissions: { include: { permission: true } },
      userRoles: { include: { user: true } },
    });
  }

  async updateRole(id: string, data: Partial<{
    name: string;
    displayName: string;
    description: string;
    level: number;
  }>) {
    return db.role.update(id, data);
  }

  async deleteRole(id: string) {
    // Check if role is system role
    const role = await db.role.findById(id);
    if (role?.isSystem) {
      throw new Error("Cannot delete system role");
    }
    return db.role.delete(id);
  }

  // ===========================================================================
  // ROLE PERMISSIONS
  // ===========================================================================

  async assignPermissionToRole(roleId: string, permissionId: string, grantedById?: string) {
    return db.rolePermission.create({
      roleId,
      permissionId,
      grantedById,
    });
  }

  async assignPermissionsToRole(roleId: string, permissionIds: string[], grantedById?: string) {
    const data = permissionIds.map((permissionId) => ({
      roleId,
      permissionId,
      grantedById,
    }));
    return db.rolePermission.createMany(data);
  }

  async removePermissionFromRole(roleId: string, permissionId: string) {
    return db.rolePermission.deleteWhere({ roleId, permissionId });
  }

  async setRolePermissions(roleId: string, permissionIds: string[], grantedById?: string) {
    // Remove all existing permissions
    await db.rolePermission.deleteMany({ roleId });

    // Add new permissions
    if (permissionIds.length > 0) {
      return this.assignPermissionsToRole(roleId, permissionIds, grantedById);
    }
  }

  // ===========================================================================
  // USER ROLES
  // ===========================================================================

  /**
   * Helper to sync local roles to Clerk publicMetadata
   */
  private async syncClerkRoles(userId: string) {
    try {
      const user = await db.user.findById(userId);
      if (!user || !user.clerkUserId) return;

      const userRoles = await this.getUserRoles(userId);
      const rolesList = userRoles.map((ur: any) => ur.role.name);
      const primaryUserRole = userRoles.find((ur: any) => ur.isPrimary);
      const primaryRole = primaryUserRole ? primaryUserRole.role.name : null;

      await clerkClient.users.updateUser(user.clerkUserId, {
        publicMetadata: {
          roles: rolesList,
          role: primaryRole, // Set primary role for easy access
        },
      });
    } catch (error) {
      console.error(`Failed to sync roles to Clerk for user ${userId}:`, error);
      // We don't throw here to avoid failing the transaction if Clerk is down
    }
  }

  async assignRoleToUser(userId: string, roleId: string, isPrimary = false, assignedById?: string) {
    const result = await db.userRole.create({
      userId,
      roleId,
      isPrimary,
      assignedById,
    });

    // Sync to Clerk
    await this.syncClerkRoles(userId);

    return result;
  }

  async removeRoleFromUser(userId: string, roleId: string) {
    const result = await db.userRole.deleteWhere({ userId, roleId });

    // Sync to Clerk
    await this.syncClerkRoles(userId);

    return result;
  }

  async getUserRoles(userId: string) {
    return db.userRole.findMany({
      where: { userId },
      include: {
        role: {
          include: {
            rolePermissions: { include: { permission: true } },
          },
        },
      },
    });
  }

  async getUserPermissions(userId: string): Promise<string[]> {
    const userRoles = await this.getUserRoles(userId);

    const permissions = userRoles.flatMap((ur: any) =>
      ur.role.rolePermissions.map((rp: any) => rp.permission.name)
    );

    return [...new Set(permissions)] as string[];
  }

  async setPrimaryRole(userId: string, roleId: string) {
    // Remove primary from all roles
    await db.userRole.updateMany({ userId }, { isPrimary: false });

    // Set new primary
    return db.userRole.updateWhere({ userId, roleId }, { isPrimary: true });
  }

  // ===========================================================================
  // SOFT ROLES (for direct permission assignment)
  // ===========================================================================

  async getOrCreateSoftRole(userId: string, organisationId: string) {
    const softRoleName = `soft_${userId}`;

    const existing = await db.role.findFirst({
      name: softRoleName,
      organisationId,
      isSoft: true,
    });

    if (existing) {
      return existing;
    }

    return db.role.create({
      name: softRoleName,
      isSoft: true,
      isSystem: false,
      organisationId,
      level: 999, // Lowest priority
    });
  }

  async assignDirectPermissions(
    userId: string,
    organisationId: string,
    permissionIds: string[],
    grantedById?: string
  ) {
    const softRole = await this.getOrCreateSoftRole(userId, organisationId);

    // Set permissions on soft role
    await this.setRolePermissions(softRole.id, permissionIds, grantedById);

    // Ensure user has this soft role
    const hasRole = await db.userRole.exists({ userId, roleId: softRole.id });
    if (!hasRole) {
      await this.assignRoleToUser(userId, softRole.id, false, grantedById);
    }

    return softRole;
  }

  // ===========================================================================
  // SYSTEM ROLES (CommIQ Staff)
  // ===========================================================================

  async getSystemAdminRoles() {
    return db.systemRole.findAll({
      systemRolePermissions: { include: { permission: true } },
    });
  }

  async createSystemRole(data: {
    name: string;
    displayName: string;
    description?: string;
    level?: number;
  }) {
    return db.systemRole.create(data);
  }

  async assignPermissionToSystemRole(systemRoleId: string, permissionId: string) {
    return db.systemRolePermission.create({
      systemRoleId,
      permissionId,
    });
  }

  async setSystemRolePermissions(systemRoleId: string, permissionIds: string[]) {
    await db.systemRolePermission.deleteMany({ systemRoleId });

    const data = permissionIds.map((permissionId) => ({
      systemRoleId,
      permissionId,
    }));

    return db.systemRolePermission.createMany(data);
  }
}

export const rbacService = new RbacService();
