// middleware/authorizationMiddleware.ts
import { Request, Response, NextFunction } from 'express';
import { AdminService } from '../services/AdminService.js';

export interface AuthenticatedRequest extends Request {
  auth?: {
    userId: string;
    clerkId: string;
  };
  user?: {
    id: string;
    role: string;
    is_super_admin: boolean;
    is_system_admin: boolean;
  };
}

/**
 * Verify user is Super Admin
 * Only Super Admin can access
 */
export const requireSuperAdmin = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.auth?.userId;

    if (!userId) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'User not authenticated',
      });
    }

    const user = await AdminService.getUserById(userId);

    if (!user) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'User not found',
      });
    }

    if (!user.is_super_admin) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'Only Super Admin can perform this action',
        requiredRole: 'super_admin',
        userRole: user.role,
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Super Admin check failed:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Authorization check failed',
    });
  }
};

/**
 * Verify user is System Admin
 * Only System Admin can access
 */
export const requireSystemAdmin = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.auth?.userId;

    if (!userId) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'User not authenticated',
      });
    }

    const user = await AdminService.getUserById(userId);

    if (!user) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'User not found',
      });
    }

    if (!user.is_system_admin) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'Only System Admin can perform this action',
        requiredRole: 'system_admin',
        userRole: user.role,
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('System Admin check failed:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Authorization check failed',
    });
  }
};

/**
 * Verify user is Super Admin OR System Admin
 * Either admin level can access
 */
export const requireAdminRole = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.auth?.userId;

    if (!userId) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'User not authenticated',
      });
    }

    const user = await AdminService.getUserById(userId);

    if (!user) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'User not found',
      });
    }

    const isAdmin = user.is_super_admin || user.is_system_admin;

    if (!isAdmin) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'Only Admin users can perform this action',
        requiredRoles: ['super_admin', 'system_admin'],
        userRole: user.role,
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Admin role check failed:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Authorization check failed',
    });
  }
};

/**
 * Check specific permission
 * User must have role with the permission
 */
export const requirePermission = (permission: string) => {
  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const userId = req.auth?.userId;

      if (!userId) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }

      const user = await AdminService.getUserById(userId);

      if (!user) {
        return res.status(404).json({
          error: 'Not Found',
          message: 'User not found',
        });
      }

      const hasPermission = await AdminService.hasPermission(userId, permission);

      if (!hasPermission) {
        return res.status(403).json({
          error: 'Forbidden',
          message: `Missing required permission: ${permission}`,
          requiredPermission: permission,
        });
      }

      req.user = user;
      next();
    } catch (error) {
      console.error('Permission check failed:', error);
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Permission check failed',
      });
    }
  };
};

/**
 * Optional: Load user info into request without blocking
 * Useful for routes that work for both authenticated and unauthenticated users
 */
export const loadUserIfAuthenticated = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.auth?.userId;

    if (userId) {
      const user = await AdminService.getUserById(userId);
      if (user) {
        req.user = user;
      }
    }

    next();
  } catch (error) {
    console.error('Load user failed:', error);
    next(); // Continue anyway
  }
};
