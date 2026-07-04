// =============================================================================
// INVITATION MODULE - ROUTES
// =============================================================================

import { Router } from "express";
import {
    createInvitation,
    getInvitations,
    getInvitationById,
    revokeInvitation,
    resendInvitation,
    deleteInvitation,
    acceptInvitation,
    verifyInvitationToken,
    getPendingInvitationsCount,
} from "./invitation.controller.js";
import { attachAuthContext, requirePermission } from "../auth/auth.middleware.js";

const router = Router();

// All routes require auth context
router.use(attachAuthContext);

// Invitation management (requires team:invite permission)
router.post("/", requirePermission("team:invite"), createInvitation);
router.get("/", requirePermission("team:read"), getInvitations);
router.get("/stats/pending-count", requirePermission("team:read"), getPendingInvitationsCount);
router.get("/:id", requirePermission("team:read"), getInvitationById);
router.post("/:id/revoke", requirePermission("team:invite"), revokeInvitation);
router.post("/:id/resend", requirePermission("team:invite"), resendInvitation);
router.delete("/:id", requirePermission("team:remove"), deleteInvitation);

// Public routes (no auth required)
const publicRouter = Router();
publicRouter.post("/accept", acceptInvitation);
publicRouter.get("/verify/:token", verifyInvitationToken);

export const invitationPublicRoutes = publicRouter;
export default router;
