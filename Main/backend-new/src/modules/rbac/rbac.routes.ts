// =============================================================================
// RBAC MODULE - ROUTES
// =============================================================================

import { Router } from "express";
import {
  getPermissions,
  createPermission,
  getSystemRoles,
  getOrganisationRoles,
  createRole,
  getRole,
  updateRole,
  deleteRole,
  setRolePermissions,
  getUserRoles,
  assignRoleToUser,
  removeRoleFromUser,
  assignDirectPermissions,
} from "./rbac.controller.js";
import {
  attachAuthContext,
  requirePermission,
  requireSystemUser,
} from "../auth/auth.middleware.js";

const router = Router();

// All routes require auth context
router.use(attachAuthContext);

// ---------------------------------------------------------------------------
// PERMISSIONS (System Admin only)
// ---------------------------------------------------------------------------
router.get("/permissions", getPermissions);
router.post("/permissions", requireSystemUser, createPermission);

// ---------------------------------------------------------------------------
// SYSTEM ROLES (View: all, Manage: System Admin)
// ---------------------------------------------------------------------------
router.get("/system-roles", getSystemRoles);

// ---------------------------------------------------------------------------
// ORGANISATION ROLES
// ---------------------------------------------------------------------------
router.get("/roles", getOrganisationRoles);
router.get("/roles/org/:organisationId", requireSystemUser, getOrganisationRoles);
router.post("/roles", requirePermission("role:manage"), createRole);
router.get("/roles/:id", getRole);
router.patch("/roles/:id", requirePermission("role:manage"), updateRole);
router.delete("/roles/:id", requirePermission("role:manage"), deleteRole);
router.put("/roles/:id/permissions", requirePermission("role:manage"), setRolePermissions);

// ---------------------------------------------------------------------------
// USER ROLES
// ---------------------------------------------------------------------------
router.get("/users/:userId/roles", getUserRoles);
router.post("/users/:userId/roles", requirePermission("user:change_role"), assignRoleToUser);
router.delete("/users/:userId/roles/:roleId", requirePermission("user:change_role"), removeRoleFromUser);
router.post("/users/:userId/permissions", requirePermission("user:change_role"), assignDirectPermissions);

export default router;
