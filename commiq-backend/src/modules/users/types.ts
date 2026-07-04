/**
 * User Domain Types
 * Defines the User entity and related types
 */

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: 'admin' | 'manager' | 'user';
  status: 'active' | 'inactive' | 'suspended';
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  clerkId?: string;
}

export interface UserResponse extends User {
  // Additional fields for API responses
}

export interface UserListResponse {
  users: User[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export type CreateUserInput = {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role?: 'admin' | 'manager' | 'user';
  status?: 'active' | 'inactive' | 'suspended';
  clerkId?: string;
};

export type UpdateUserInput = {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  role?: 'admin' | 'manager' | 'user';
  status?: 'active' | 'inactive' | 'suspended';
};
