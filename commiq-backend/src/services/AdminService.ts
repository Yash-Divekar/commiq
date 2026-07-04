// services/AdminService.ts
/**
 * Admin Service
 * Static service for admin and role management
 * Complements the instance-based UserService
 */

import { query } from '../shared/db/connection.js';
import { logger } from '../utils/logger.js';

export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  is_super_admin: boolean;
  is_system_admin: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface UserRole {
  id: number;
  user_id: string;
  role_name: string;
  created_at: Date;
}

export interface RoleDefinition {
  id: number;
  name: string;
  description: string;
  permissions: string[];
  is_system_role: boolean;
  created_at: Date;
}

export class AdminService {
  /**
   * Get user with admin status
   */
  static async getUserById(userId: string): Promise<AdminUser | null> {
    try {
      const result = await query(
        `SELECT id, email, first_name, last_name, role, is_super_admin, is_system_admin, created_at, updated_at
         FROM users WHERE id = $1`,
        [userId]
      );

      if (result.rows.length === 0) {
        return null;
      }

      const user = result.rows[0];
      return {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role || 'user',
        is_super_admin: user.is_super_admin || false,
        is_system_admin: user.is_system_admin || false,
        created_at: user.created_at,
        updated_at: user.updated_at,
      };
    } catch (error) {
      logger.error('Error getting user by ID:', error);
      throw error;
    }
  }

  /**
   * Check if user is Super Admin
   */
  static async isSuperAdmin(userId: string): Promise<boolean> {
    try {
      const user = await this.getUserById(userId);
      return user?.is_super_admin || false;
    } catch (error) {
      logger.error('Error checking super admin:', error);
      return false;
    }
  }

  /**
   * Check if user is System Admin
   */
  static async isSystemAdmin(userId: string): Promise<boolean> {
    try {
      const user = await this.getUserById(userId);
      return user?.is_system_admin || false;
    } catch (error) {
      logger.error('Error checking system admin:', error);
      return false;
    }
  }

  /**
   * Check if user is Admin (Super or System)
   */
  static async isAdmin(userId: string): Promise<boolean> {
    try {
      const superAdmin = await this.isSuperAdmin(userId);
      const systemAdmin = await this.isSystemAdmin(userId);
      return superAdmin || systemAdmin;
    } catch (error) {
      logger.error('Error checking admin:', error);
      return false;
    }
  }

  /**
   * Get all roles for user
   */
  static async getUserRoles(userId: string): Promise<UserRole[]> {
    try {
      const result = await query(
        `SELECT id, user_id, role_name, created_at FROM user_roles WHERE user_id = $1`,
        [userId]
      );
      return result.rows;
    } catch (error) {
      logger.error('Error getting user roles:', error);
      throw error;
    }
  }

  /**
   * Get role definition by name
   */
  static async getRoleByName(roleName: string): Promise<RoleDefinition | null> {
    try {
      const result = await query(
        `SELECT id, name, description, permissions, is_system_role, created_at FROM roles WHERE name = $1`,
        [roleName]
      );

      if (result.rows.length === 0) {
        return null;
      }

      const role = result.rows[0];
      return {
        id: role.id,
        name: role.name,
        description: role.description,
        permissions: Array.isArray(role.permissions) 
          ? role.permissions 
          : JSON.parse(role.permissions || '[]'),
        is_system_role: role.is_system_role,
        created_at: role.created_at,
      };
    } catch (error) {
      logger.error('Error getting role by name:', error);
      throw error;
    }
  }

  /**
   * Promote user to Super Admin
   */
  static async promoteToSuperAdmin(userId: string): Promise<AdminUser | null> {
    try {
      await query(
        `UPDATE users SET is_super_admin = true, role = 'super_admin', updated_at = NOW() WHERE id = $1`,
        [userId]
      );
      return await this.getUserById(userId);
    } catch (error) {
      logger.error('Error promoting to super admin:', error);
      throw error;
    }
  }

  /**
   * Promote user to System Admin
   */
  static async promoteToSystemAdmin(userId: string): Promise<AdminUser | null> {
    try {
      await query(
        `UPDATE users SET is_system_admin = true, role = 'system_admin', updated_at = NOW() WHERE id = $1`,
        [userId]
      );
      return await this.getUserById(userId);
    } catch (error) {
      logger.error('Error promoting to system admin:', error);
      throw error;
    }
  }

  /**
   * Demote admin to regular user
   */
  static async demoteFromAdmin(userId: string): Promise<AdminUser | null> {
    try {
      await query(
        `UPDATE users SET is_super_admin = false, is_system_admin = false, role = 'user', updated_at = NOW() WHERE id = $1`,
        [userId]
      );
      return await this.getUserById(userId);
    } catch (error) {
      logger.error('Error demoting from admin:', error);
      throw error;
    }
  }

  /**
   * Check if user has permission
   */
  static async hasPermission(
    userId: string,
    permission: string
  ): Promise<boolean> {
    try {
      const roles = await this.getUserRoles(userId);

      for (const userRole of roles) {
        const role = await this.getRoleByName(userRole.role_name);
        if (role?.permissions.includes(permission)) {
          return true;
        }
      }

      return false;
    } catch (error) {
      logger.error('Error checking permission:', error);
      throw error;
    }
  }

  /**
   * Get all admins
   */
  static async getAllAdmins(): Promise<AdminUser[]> {
    try {
      const result = await query(
        `SELECT id, email, first_name, last_name, role, is_super_admin, is_system_admin, created_at, updated_at
         FROM users WHERE is_super_admin = true OR is_system_admin = true`
      );

      return result.rows.map((user: any) => ({
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
        is_super_admin: user.is_super_admin,
        is_system_admin: user.is_system_admin,
        created_at: user.created_at,
        updated_at: user.updated_at,
      }));
    } catch (error) {
      logger.error('Error getting all admins:', error);
      throw error;
    }
  }

  /**
   * Log admin action for audit trail
   */
  static async logAdminAction(
    adminId: string,
    action: string,
    details: any
  ): Promise<void> {
    try {
      // Only log if admin_audit_logs table exists
      await query(
        `INSERT INTO admin_audit_logs (admin_id, action, details, created_at)
         VALUES ($1, $2, $3, NOW())`,
        [adminId, action, JSON.stringify(details)]
      );
    } catch (error) {
      // Don't throw - audit logging shouldn't fail the operation
      logger.warn('Error logging admin action:', error);
    }
  }
}
