// =============================================================================
// USER MODULE - ROUTES
// =============================================================================

import { Router } from "express";
import {
	syncUser,
	getMe,
	getUsersByOrganisation,
	getUserById,
	updateUser,
	removeUser,
	getUserStats,
	checkCanRemoveUser,
	getUserActivity,
} from "./user.controller.js";
import {
	attachAuthContext,
	requireOrgAccess,
	requirePermission,
} from "../auth/auth.middleware.js";

const router = Router();

// Sync user from Clerk (public-ish, requires auth token)
router.post("/sync", syncUser);

// Get current user
router.get("/me", attachAuthContext, getMe);

// Get users by organisation (with pagination and search)
router.get(
	"/organisation/:organisationId",
	attachAuthContext,
	requireOrgAccess("organisationId"),
	requirePermission("team:read"),
	getUsersByOrganisation
);

// Get organisation user statistics
router.get(
	"/organisation/:organisationId/stats",
	attachAuthContext,
	requireOrgAccess("organisationId"),
	requirePermission("team:read"),
	getUserStats
);

// Get user by ID
router.get(
	"/:id",
	attachAuthContext,
	requirePermission("team:read"),
	getUserById
);

// Update user profile
router.patch(
	"/:id",
	attachAuthContext,
	requirePermission("team:update"),
	updateUser
);

// Remove user from organisation
router.delete(
	"/:id",
	attachAuthContext,
	requirePermission("team:remove"),
	removeUser
);

// Check if user can be removed
router.get(
	"/:id/can-remove",
	attachAuthContext,
	requirePermission("team:read"),
	checkCanRemoveUser
);

// Get user activity log
router.get(
	"/:id/activity",
	attachAuthContext,
	requirePermission("team:read"),
	getUserActivity
);

export default router;
