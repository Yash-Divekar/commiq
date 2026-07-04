
import { BaseRepository } from "../../repositories/base.repository.js";
import { prismaPg } from "../../lib/prisma-postgres.js";

export class UserRepository extends BaseRepository<typeof prismaPg.user> {
    constructor() {
        super(prismaPg.user);
    }

    // Custom query: Find by Clerk ID with full relations
    async findByClerkId(clerkUserId: string) {
        return this.model.findUnique({
            where: { clerkUserId },
            include: {
                organisation: true,
                userRoles: {
                    include: {
                        role: {
                            include: {
                                rolePermissions: {
                                    include: { permission: true }
                                }
                            }
                        }
                    }
                }
            },
        });
    }

    // Custom query: Find by ID with full relations
    async findByIdWithRoles(id: string) {
        return this.model.findUnique({
            where: { id },
            include: {
                organisation: true,
                userRoles: {
                    include: {
                        role: {
                            include: {
                                rolePermissions: {
                                    include: { permission: true }
                                }
                            }
                        }
                    }
                }
            },
        });
    }

    // Custom aggregation: Count active users
    async countActiveByOrganisation(organisationId: string, since: Date) {
        return this.model.count({
            where: {
                organisationId,
                lastLogin: {
                    gte: since
                }
            }
        });
    }

    // Custom aggregation: Count new users
    async countNewUsersByOrganisation(organisationId: string, since: Date) {
        return this.model.count({
            where: {
                organisationId,
                createdAt: {
                    gte: since
                }
            }
        });
    }

    // Custom query: Find admins
    async findAdminsByOrganisation(organisationId: string) {
        return this.model.findMany({
            where: { organisationId },
            include: {
                userRoles: {
                    include: { role: true }
                }
            }
        });
    }

    // Custom raw query: Count owners (complex logic not easily done with standard count)
    async countOwnersInOrganisation(organisationId: string) {
        const ownerCount = await prismaPg.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(DISTINCT u.id) as count
      FROM "User" u
      INNER JOIN "UserRole" ur ON ur."userId" = u.id
      INNER JOIN "Role" r ON r.id = ur."roleId"
      WHERE u."organisationId" = ${organisationId}
      AND (r.name = 'Owner' OR r.level = 1)
    `;
        return Number(ownerCount[0]?.count || 0);
    }
}

export const userRepository = new UserRepository();
