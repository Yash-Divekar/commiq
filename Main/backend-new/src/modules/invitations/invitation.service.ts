// =============================================================================
// INVITATION MODULE - SERVICE
// =============================================================================

import { db } from "../../repositories/index.js";
import crypto from "crypto";

export class InvitationService {
    /**
     * Create a new invitation
     */
    async createInvitation(data: {
        email: string;
        organisationId: string;
        roleId?: string;
        invitedById?: string;
        expiresInDays?: number;
    }) {
        const { email, organisationId, roleId, invitedById, expiresInDays = 7 } = data;

        // Check if user already exists in the organisation
        const existingUser = await db.user.findFirst({
            where: {
                email,
                organisationId,
            },
        });

        if (existingUser) {
            throw new Error("User already exists in this organisation");
        }

        // Check for existing pending invitation
        const existingInvitation = await db.invitation.findFirst({
            where: {
                email,
                organisationId,
                acceptedAt: null,
                revokedAt: null,
                expiresAt: {
                    gte: new Date(),
                },
            },
        });

        if (existingInvitation) {
            throw new Error("An active invitation already exists for this email");
        }

        // Create invitation
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + expiresInDays);

        return db.invitation.create({
            email,
            organisationId,
            roleId: roleId || null,
            invitedById: invitedById || null,
            token: crypto.randomBytes(32).toString("hex"),
            expiresAt,
        });
    }

    /**
     * Get all invitations for an organisation
     */
    async getOrganisationInvitations(
        organisationId: string,
        options?: {
            status?: "pending" | "accepted" | "expired" | "revoked";
            page?: number;
            pageSize?: number;
        }
    ) {
        const { status = "pending", page = 1, pageSize = 10 } = options || {};

        const now = new Date();
        let where: any = { organisationId };

        switch (status) {
            case "pending":
                where.acceptedAt = null;
                where.revokedAt = null;
                where.expiresAt = { gte: now };
                break;
            case "accepted":
                where.acceptedAt = { not: null };
                break;
            case "expired":
                where.acceptedAt = null;
                where.revokedAt = null;
                where.expiresAt = { lt: now };
                break;
            case "revoked":
                where.revokedAt = { not: null };
                break;
        }

        return db.invitation.paginate({
            where,
            page,
            pageSize,
            orderBy: { createdAt: "desc" },
            include: {
                role: true,
                invitedBy: {
                    select: {
                        id: true,
                        email: true,
                        firstName: true,
                        lastName: true,
                    },
                },
            },
        });
    }

    /**
     * Get invitation by ID
     */
    async getInvitationById(id: string) {
        return db.invitation.findById(id, {
            organisation: true,
            role: true,
            invitedBy: {
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                },
            },
        });
    }

    /**
     * Get invitation by token
     */
    async getInvitationByToken(token: string) {
        return db.invitation.findUnique(
            { token },
            {
                organisation: true,
                role: true,
            }
        );
    }

    /**
     * Revoke an invitation
     */
    async revokeInvitation(id: string) {
        const invitation = await db.invitation.findById(id);

        if (!invitation) {
            throw new Error("Invitation not found");
        }

        if (invitation.acceptedAt) {
            throw new Error("Cannot revoke an accepted invitation");
        }

        if (invitation.revokedAt) {
            throw new Error("Invitation is already revoked");
        }

        return db.invitation.update(id, {
            revokedAt: new Date(),
        });
    }

    /**
     * Resend invitation (creates new token and extends expiry)
     */
    async resendInvitation(id: string, expiresInDays: number = 7) {
        const invitation = await db.invitation.findById(id);

        if (!invitation) {
            throw new Error("Invitation not found");
        }

        if (invitation.acceptedAt) {
            throw new Error("Cannot resend an accepted invitation");
        }

        if (invitation.revokedAt) {
            throw new Error("Cannot resend a revoked invitation");
        }

        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + expiresInDays);

        return db.invitation.update(id, {
            token: crypto.randomBytes(32).toString("hex"),
            expiresAt,
        });
    }

    /**
     * Accept invitation (this would be called after user signs up via Clerk)
     */
    async acceptInvitation(token: string, clerkUserId: string) {
        const invitation = await this.getInvitationByToken(token);

        if (!invitation) {
            throw new Error("Invalid invitation token");
        }

        if (invitation.acceptedAt) {
            throw new Error("Invitation has already been accepted");
        }

        if (invitation.revokedAt) {
            throw new Error("Invitation has been revoked");
        }

        if (new Date() > invitation.expiresAt) {
            throw new Error("Invitation has expired");
        }

        // Check if user already exists
        let user = await db.user.findUnique({ clerkUserId });

        if (user && user.organisationId !== invitation.organisationId) {
            throw new Error("User already belongs to another organisation");
        }

        // Create or update user
        if (!user) {
            user = await db.user.create({
                clerkUserId,
                email: invitation.email,
                organisationId: invitation.organisationId,
            });
        }

        // Assign role if specified
        if (invitation.roleId) {
            await db.userRole.upsert(
                {
                    userId_roleId: {
                        userId: user.id,
                        roleId: invitation.roleId,
                    },
                },
                {
                    isPrimary: true,
                },
                {
                    userId: user.id,
                    roleId: invitation.roleId,
                    isPrimary: true,
                }
            );
        }

        // Mark invitation as accepted
        await db.invitation.update(invitation.id, {
            acceptedAt: new Date(),
        });

        return user;
    }

    /**
     * Delete invitation
     */
    async deleteInvitation(id: string) {
        return db.invitation.delete(id);
    }

    /**
     * Get pending invitations count for an organisation
     */
    async getPendingInvitationsCount(organisationId: string) {
        return db.invitation.count({
            organisationId,
            acceptedAt: null,
            revokedAt: null,
            expiresAt: { gte: new Date() },
        });
    }
}

export const invitationService = new InvitationService();
