// Helper utilities

import { randomUUID } from 'crypto';

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return randomUUID();
}

/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number format (basic)
 */
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return phoneRegex.test(phone);
}

/**
 * Hash password (placeholder - implement with bcrypt in production)
 */
export async function hashPassword(password: string): Promise<string> {
  // TODO: Implement bcrypt hashing in production
  return Buffer.from(password).toString('base64');
}

/**
 * Verify password (placeholder)
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  // TODO: Implement bcrypt verification in production
  return Buffer.from(password).toString('base64') === hash;
}

/**
 * Sanitize user data for API responses (remove sensitive info)
 */
export function sanitizeUser(user: any) {
  const { ...sanitized } = user;
  return sanitized;
}

/**
 * Format user for response
 */
export function formatUserResponse(user: any) {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone || null,
    avatar: user.avatar || null,
    role: user.role,
    status: user.status,
    lastLogin: user.lastLogin || null,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}
