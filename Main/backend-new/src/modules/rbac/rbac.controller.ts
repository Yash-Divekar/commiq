// =============================================================================
// RBAC MODULE - CONTROLLER
// =============================================================================

import type { Request, Response } from "express";
import { rbacService } from "./rbac.service.js";

// ===========================================================================
// PERMISSIONS
// ===========================================================================

export const getPermissions = async (req: Request, res: Response) => {
  try {
    const { scope } = req.query;
    const permissions = await rbacService.getPermissions(scope as any);
    res.json(permissions);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch permissions" });
  }
};

export const createPermission = async (req: Request, res: Response) => {
  try {
    const permission = await rbacService.createPermission(req.body);
    res.status(201).json(permission);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to create permission" });
  }
};

// ===========================================================================
// ROLES
// ===========================================================================

export const getSystemRoles = async (_req: Request, res: Response) => {
  try {
    const roles = await rbacService.getSystemRoles();
    res.json(roles);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch system roles" });
  }
};

export const getOrganisationRoles = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId || req.params.organisationId;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    const roles = await rbacService.getOrganisationRoles(organisationId);
    res.json(roles);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch roles" });
  }
};

export const createRole = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId || req.body.organisationId;

    const role = await rbacService.createRole({
      ...req.body,
      organisationId,
      isSystem: false,
      isSoft: false,
    });

    res.status(201).json(role);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to create role" });
  }
};

export const getRole = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Role ID required" });
    }

    const role = await rbacService.getRoleById(id);

    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }

    res.json(role);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch role" });
  }
};

export const updateRole = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Role ID required" });
    }

    const role = await rbacService.updateRole(id, req.body);
    res.json(role);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to update role" });
  }
};

export const deleteRole = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Role ID required" });
    }

    await rbacService.deleteRole(id);
    res.status(204).send();
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to delete role" });
  }
};

// ===========================================================================
// ROLE PERMISSIONS
// ===========================================================================

export const setRolePermissions = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Role ID required" });
    }

    const { permissionIds } = req.body;
    const grantedById = req.authContext?.user?.id;

    await rbacService.setRolePermissions(id, permissionIds, grantedById);

    const role = await rbacService.getRoleById(id);
    res.json(role);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to set role permissions" });
  }
};

// ===========================================================================
// USER ROLES
// ===========================================================================

export const getUserRoles = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;

    if (!userId) {
      return res.status(400).json({ message: "User ID required" });
    }

    const roles = await rbacService.getUserRoles(userId);
    res.json(roles);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch user roles" });
  }
};

export const assignRoleToUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;

    if (!userId) {
      return res.status(400).json({ message: "User ID required" });
    }

    const { roleId, isPrimary } = req.body;
    const assignedById = req.authContext?.user?.id;

    const userRole = await rbacService.assignRoleToUser(userId, roleId, isPrimary, assignedById);
    res.status(201).json(userRole);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to assign role" });
  }
};

export const removeRoleFromUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    const roleId = req.params.roleId;

    if (!userId || !roleId) {
      return res.status(400).json({ message: "User ID and Role ID required" });
    }

    await rbacService.removeRoleFromUser(userId, roleId);
    res.status(204).send();
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to remove role" });
  }
};

export const assignDirectPermissions = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;

    if (!userId) {
      return res.status(400).json({ message: "User ID required" });
    }

    const { permissionIds, organisationId } = req.body;
    const orgId = organisationId || req.authContext?.organisationId;
    const grantedById = req.authContext?.user?.id;

    if (!orgId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    const softRole = await rbacService.assignDirectPermissions(
      userId,
      orgId,
      permissionIds,
      grantedById
    );

    res.json(softRole);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to assign permissions" });
  }
};
