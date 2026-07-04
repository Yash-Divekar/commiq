/**
 * Create User DTO (Data Transfer Object)
 * Defines the shape of data for creating a user
 */

export interface CreateUserDto {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role?: 'admin' | 'manager' | 'user';
  status?: 'active' | 'inactive' | 'suspended';
  clerkId?: string;
}
