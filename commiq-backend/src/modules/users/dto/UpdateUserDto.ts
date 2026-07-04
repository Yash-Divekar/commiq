/**
 * Update User DTO (Data Transfer Object)
 * Defines the shape of data for updating a user
 */

export interface UpdateUserDto {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  role?: 'admin' | 'manager' | 'user';
  status?: 'active' | 'inactive' | 'suspended';
}
