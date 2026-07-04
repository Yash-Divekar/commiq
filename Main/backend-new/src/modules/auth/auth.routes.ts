// =============================================================================
// AUTH MODULE - ROUTES
// =============================================================================

import { Router } from "express";
import { getAuthContext, checkPermission, syncSystemUser } from "./auth.controller.js";
import { requireSystemUser } from "./auth.middleware.js";

const router = Router();

// Get current auth context (user type, permissions, org)
router.get("/context", getAuthContext);

// Check if current user has a specific permission
router.get("/check/:permission", checkPermission);

// Sync system user (only for system admins)
router.post("/system/sync", requireSystemUser, syncSystemUser);

export default router;
