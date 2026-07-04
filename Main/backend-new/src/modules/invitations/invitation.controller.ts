// =============================================================================
// INVITATION MODULE - CONTROLLER
// =============================================================================

import type { Request, Response } from "express";
import { invitationService } from "./invitation.service.js";
import { successResponse, errorResponse } from "../../lib/api-response.js";

/**
 * Create a new invitation
 * POST /api/invitations
 */
export const createInvitation = async (req: Request, res: Response) => {
    try {
        const { email, roleId, expiresInDays } = req.body;
        const organisationId = req.authContext?.organisationId;
        const invitedById = req.authContext?.user?.id;

        if (!organisationId) {
            return errorResponse(res, 400, "Organisation ID is required", "ORG_ID_REQUIRED");
        }

        if (!email) {
            return errorResponse(res, 400, "Email is required", "EMAIL_REQUIRED");
        }

        const invitation = await invitationService.createInvitation({
            email,
            organisationId,
            roleId,
            invitedById,
            expiresInDays,
        });

        return successResponse(res, "Invitation created successfully", invitation, { status: 201 });
    } catch (err: any) {
        console.error("Create invitation error:", err);
        return errorResponse(
            res,
            400,
            err.message ?? "Failed to create invitation",
            "INVITATION_CREATE_FAILED"
        );
    }
};

/**
 * Get all invitations for the organisation
 * GET /api/invitations?status=pending&page=1&pageSize=10
 */
export const getInvitations = async (req: Request, res: Response) => {
    try {
        const organisationId = req.authContext?.organisationId;

        if (!organisationId) {
            return errorResponse(res, 400, "Organisation ID is required", "ORG_ID_REQUIRED");
        }

        const status = (req.query.status as any) || "pending";
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = Math.min(parseInt(req.query.pageSize as string) || 10, 100);

        const result = await invitationService.getOrganisationInvitations(organisationId, {
            status,
            page,
            pageSize,
        });

        return successResponse(res, "Invitations fetched successfully", result);
    } catch (err: any) {
        console.error("Get invitations error:", err);
        return errorResponse(
            res,
            500,
            err.message ?? "Failed to fetch invitations",
            "INVITATION_FETCH_FAILED"
        );
    }
};

/**
 * Get invitation by ID
 * GET /api/invitations/:id
 */
export const getInvitationById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const organisationId = req.authContext?.organisationId;

        if (!id) return errorResponse(res, 400, "Invitation ID is required", "ID_REQUIRED");
        const invitation = await invitationService.getInvitationById(id);

        if (!invitation) {
            return errorResponse(res, 404, "Invitation not found", "INVITATION_NOT_FOUND");
        }

        // Verify invitation belongs to user's organisation
        if (invitation.organisationId !== organisationId) {
            return errorResponse(res, 403, "Access denied", "ACCESS_DENIED");
        }

        return successResponse(res, "Invitation fetched successfully", invitation);
    } catch (err: any) {
        console.error("Get invitation error:", err);
        return errorResponse(
            res,
            500,
            err.message ?? "Failed to fetch invitation",
            "INVITATION_FETCH_FAILED"
        );
    }
};

/**
 * Revoke an invitation
 * POST /api/invitations/:id/revoke
 */
export const revokeInvitation = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const organisationId = req.authContext?.organisationId;

        if (!id) return errorResponse(res, 400, "Invitation ID is required", "ID_REQUIRED");
        const invitation = await invitationService.getInvitationById(id);

        if (!invitation) {
            return errorResponse(res, 404, "Invitation not found", "INVITATION_NOT_FOUND");
        }

        if (invitation.organisationId !== organisationId) {
            return errorResponse(res, 403, "Access denied", "ACCESS_DENIED");
        }

        const revokedInvitation = await invitationService.revokeInvitation(id);

        return successResponse(res, "Invitation revoked successfully", revokedInvitation);
    } catch (err: any) {
        console.error("Revoke invitation error:", err);
        return errorResponse(
            res,
            400,
            err.message ?? "Failed to revoke invitation",
            "INVITATION_REVOKE_FAILED"
        );
    }
};

/**
 * Resend an invitation
 * POST /api/invitations/:id/resend
 */
export const resendInvitation = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const organisationId = req.authContext?.organisationId;
        const { expiresInDays } = req.body;

        if (!id) return errorResponse(res, 400, "Invitation ID is required", "ID_REQUIRED");
        const invitation = await invitationService.getInvitationById(id);

        if (!invitation) {
            return errorResponse(res, 404, "Invitation not found", "INVITATION_NOT_FOUND");
        }

        if (invitation.organisationId !== organisationId) {
            return errorResponse(res, 403, "Access denied", "ACCESS_DENIED");
        }

        const updatedInvitation = await invitationService.resendInvitation(id, expiresInDays);

        return successResponse(res, "Invitation resent successfully", updatedInvitation);
    } catch (err: any) {
        console.error("Resend invitation error:", err);
        return errorResponse(
            res,
            400,
            err.message ?? "Failed to resend invitation",
            "INVITATION_RESEND_FAILED"
        );
    }
};

/**
 * Delete an invitation
 * DELETE /api/invitations/:id
 */
export const deleteInvitation = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const organisationId = req.authContext?.organisationId;

        if (!id) return errorResponse(res, 400, "Invitation ID is required", "ID_REQUIRED");
        const invitation = await invitationService.getInvitationById(id);

        if (!invitation) {
            return errorResponse(res, 404, "Invitation not found", "INVITATION_NOT_FOUND");
        }

        if (invitation.organisationId !== organisationId) {
            return errorResponse(res, 403, "Access denied", "ACCESS_DENIED");
        }

        await invitationService.deleteInvitation(id);

        return successResponse(res, "Invitation deleted successfully", null, { status: 204 });
    } catch (err: any) {
        console.error("Delete invitation error:", err);
        return errorResponse(
            res,
            400,
            err.message ?? "Failed to delete invitation",
            "INVITATION_DELETE_FAILED"
        );
    }
};

/**
 * Accept invitation (public endpoint)
 * POST /api/invitations/accept
 */
export const acceptInvitation = async (req: Request, res: Response) => {
    try {
        const { token, clerkUserId } = req.body;

        if (!token) {
            return errorResponse(res, 400, "Token is required", "TOKEN_REQUIRED");
        }

        if (!clerkUserId) {
            return errorResponse(res, 400, "Clerk user ID is required", "CLERK_ID_REQUIRED");
        }

        const user = await invitationService.acceptInvitation(token, clerkUserId);

        return successResponse(res, "Invitation accepted successfully", user);
    } catch (err: any) {
        console.error("Accept invitation error:", err);
        return errorResponse(
            res,
            400,
            err.message ?? "Failed to accept invitation",
            "INVITATION_ACCEPT_FAILED"
        );
    }
};

/**
 * Verify invitation token (public endpoint)
 * GET /api/invitations/verify/:token
 */
export const verifyInvitationToken = async (req: Request, res: Response) => {
    try {
        const { token } = req.params;

        if (!token) return errorResponse(res, 400, "Token is required", "TOKEN_REQUIRED");
        const invitation = await invitationService.getInvitationByToken(token);

        if (!invitation) {
            return errorResponse(res, 404, "Invalid invitation token", "INVALID_TOKEN");
        }

        if (invitation.acceptedAt) {
            return errorResponse(res, 400, "Invitation already accepted", "ALREADY_ACCEPTED");
        }

        if (invitation.revokedAt) {
            return errorResponse(res, 400, "Invitation has been revoked", "REVOKED");
        }

        if (new Date() > invitation.expiresAt) {
            return errorResponse(res, 400, "Invitation has expired", "EXPIRED");
        }

        return successResponse(res, "Invitation is valid", {
            email: invitation.email,
            organisationName: invitation.organisation?.organisationName,
            roleName: invitation.role?.displayName || invitation.role?.name,
            expiresAt: invitation.expiresAt,
        });
    } catch (err: any) {
        console.error("Verify invitation error:", err);
        return errorResponse(
            res,
            500,
            err.message ?? "Failed to verify invitation",
            "INVITATION_VERIFY_FAILED"
        );
    }
};

/**
 * Get pending invitations count
 * GET /api/invitations/stats/pending-count
 */
export const getPendingInvitationsCount = async (req: Request, res: Response) => {
    try {
        const organisationId = req.authContext?.organisationId;

        if (!organisationId) {
            return errorResponse(res, 400, "Organisation ID is required", "ORG_ID_REQUIRED");
        }

        const count = await invitationService.getPendingInvitationsCount(organisationId);

        return successResponse(res, "Pending invitations count fetched", { count });
    } catch (err: any) {
        console.error("Get pending count error:", err);
        return errorResponse(
            res,
            500,
            err.message ?? "Failed to get pending count",
            "COUNT_FETCH_FAILED"
        );
    }
};
