
// =============================================================================
// USER MODULE - SERVICE
// =============================================================================

import { userRepository } from "./user.repository.js";
import { db } from "../../repositories/index.js";
import type { CreateUserDto, UpdateUserDto } from "./user.contract.js";

export class UserService {
  /**
   * Sync user from Clerk webhook or login
   * Best Practice: Idempotent - matches user by Clerk ID first, handles updates.
   */
  async syncFromClerk(data: CreateUserDto) {
    if (!data.clerkUserId) {
      throw new Error("Clerk User ID is required for sync");
    }

    // Check if user already exists
    const existing = await userRepository.findByClerkId(data.clerkUserId);

    if (existing) {
      // Update existing user
      // Note: We cast data to any because CreateUserDto has strict requirements (like email), 
      // but `update` operations in Prisma are typically partials. 
      // However, BaseRepository.update expects strict matching if not generic enough, 
      // but typically it passes DTO to prisma.update which accepts partials.
      // Here we assume `syncFromClerk` provides a full fresh state.
      return userRepository.update(existing.id, data);
    }

    // Create new user
    return userRepository.create(data);
  }

  async findByClerkUserId(clerkUserId: string) {
    return userRepository.findByClerkId(clerkUserId);
  }

  async findById(id: string) {
    return userRepository.findByIdWithRoles(id);
  }

  // Using BaseRepository method directly via wrapper or proxy
  async findByOrganisation(organisationId: string) {
    return userRepository.findMany({
      where: { organisationId },
      include: {
        userRoles: {
          include: { role: true },
        },
      },
    });
  }

  /**
   * Get detailed user info with all roles and permissions
   */
  async getUserDetails(userId: string) {
    return userRepository.findByIdWithRoles(userId);
  }

  /**
   * Get paginated users for an organisation
   */
  async getPaginatedUsers(
    organisationId: string,
    options?: {
      page?: number;
      pageSize?: number;
      search?: string;
      roleId?: string;
    }
  ) {
    const { page = 1, pageSize = 10, search, roleId } = options || {};

    const where: any = { organisationId };

    if (search) {
      where.OR = [
        { email: { contains: search, mode: "insensitive" } },
        { firstName: { contains: search, mode: "insensitive" } },
        { lastName: { contains: search, mode: "insensitive" } },
      ];
    }

    if (roleId) {
      where.userRoles = {
        some: {
          roleId,
        },
      };
    }

    return userRepository.paginate({
      where,
      page,
      pageSize,
      orderBy: { createdAt: "desc" },
      include: {
        userRoles: {
          include: {
            role: true,
          },
        },
      },
    });
  }

  /**
   * Update user profile
   */
  async updateProfile(userId: string, data: UpdateUserDto) {
    return userRepository.update(userId, data);
  }

  /**
   * Remove user from organisation
   */
  async removeFromOrganisation(userId: string, organisationId: string) {
    const user = await userRepository.findByIdWithRoles(userId);

    if (!user) {
      throw new Error("User not found");
    }

    if (user.organisationId !== organisationId) {
      throw new Error("User does not belong to this organisation");
    }

    // Delete user (cascade will handle userRoles)
    return userRepository.delete(userId);
  }

  /**
   * Get user statistics for an organisation
   */
  async getOrganisationUserStats(organisationId: string) {
    const total = await userRepository.count({ organisationId });

    const active = await userRepository.countActiveByOrganisation(
      organisationId,
      new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    );

    const adminUsers = await userRepository.findAdminsByOrganisation(organisationId);

    // Logic: Filter those who have admin role or owner role
    const admins = adminUsers.filter(u =>
      u.userRoles.some((ur: any) => ur.role.name === "admin" || ur.role.name === "Owner" || ur.role.level <= 2)
    ).length;

    const recentlyAdded = await userRepository.countNewUsersByOrganisation(
      organisationId,
      new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    );

    // Get users by role using standard db.role for now, or we can use a roleRepository if it exists.
    // For now we access db.role to avoid complex cross-dependency in this file creation step.
    const roles = await db.role.findMany({
      where: {
        OR: [
          { organisationId },
          { organisationId: null }, // Include global roles
        ],
      },
      include: {
        userRoles: {
          where: {
            user: {
              organisationId,
            },
          },
          select: {
            userId: true,
          },
        },
      },
    });

    const usersByRole = roles.map((role) => {
      const uniqueUserIds = new Set(role.userRoles.map((ur: { userId: string }) => ur.userId));
      return {
        name: role.name,
        displayName: role.displayName,
        count: uniqueUserIds.size,
      };
    }).sort((a, b) => b.count - a.count);

    return {
      total,
      active,
      admins,
      recentlyAdded,
      inactive: total - active,
      usersByRole,
    };
  }

  /**
   * Check if user can be removed (e.g., not the last owner)
   */
  async canRemoveUser(userId: string, organisationId: string) {
    const user = await this.getUserDetails(userId);

    if (!user) {
      return { canRemove: false, reason: "User not found" };
    }

    if (user.organisationId !== organisationId) {
      return { canRemove: false, reason: "User does not belong to this organisation" };
    }

    // Check if user is an owner
    const isOwner = user.userRoles?.some(
      (ur: any) => ur.role.name === "Owner" || ur.role.level === 1
    );

    if (isOwner) {
      const count = await userRepository.countOwnersInOrganisation(organisationId);

      if (count <= 1) {
        return {
          canRemove: false,
          reason: "Cannot remove the last owner of the organisation",
        };
      }
    }

    return { canRemove: true, reason: null };
  }

  async update(id: string, data: UpdateUserDto) {
    return userRepository.update(id, data);
  }

  async delete(id: string) {
    return userRepository.delete(id);
  }
}

export const userService = new UserService();
