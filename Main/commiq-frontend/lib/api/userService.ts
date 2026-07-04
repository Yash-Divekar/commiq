/**
 * User API Service
 * Handles communication with the backend user endpoints
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface CreateUserPayload {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role?: 'admin' | 'manager' | 'user';
  status?: 'active' | 'inactive' | 'suspended';
  clerkId?: string;
  organisationId?: string;
}

export interface UserResponse {
  success: boolean;
  data: {
    user: {
      id: string;
      email: string;
      firstName: string;
      lastName: string;
      phone?: string;
      avatar?: string;
      role: string;
      status: string;
      clerkId?: string;
      createdAt: string;
      updatedAt: string;
    };
  };
  message?: string;
}

/**
 * Create a new user in the backend
 */
export async function createUser(payload: CreateUserPayload): Promise<UserResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || `Failed to create user: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string): Promise<UserResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/users/email/${email}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || `Failed to fetch user: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Check if email is available
 */
export async function checkEmailAvailability(email: string): Promise<boolean> {
  const response = await fetch(`${API_BASE_URL}/api/v1/users/check-email/${email}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    return false;
  }

  const data = await response.json();
  return data.available === true;
}

/**
 * Verify organization by id or name (identifier can be org id or org name)
 * Expected backend route: GET /api/v1/organizations/verify?identifier={identifier}
 * Returns { success: boolean, data: { organization?: { id: string, name: string } }, message?: string }
 */
export async function verifyOrganization(identifier: string): Promise<any> {
  // When running in the browser during frontend development, prefer a same-origin
  // mock API route at `/api/v1/organizations/verify`. Server-side (or when a real
  // API is configured via NEXT_PUBLIC_API_URL) use API_BASE_URL.
  const base = typeof window !== 'undefined' ? '' : API_BASE_URL;
  const url = `${base}/api/v1/organizations/verify?identifier=${encodeURIComponent(
    identifier
  )}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    // include credentials so browser will accept Set-Cookie from same-origin API
    credentials: typeof window !== 'undefined' ? 'include' : 'same-origin',
  });
  // Allow cookies (Set-Cookie) from same-origin API to be set in the browser
  // so that the server can create an HttpOnly or same-origin cookie when needed.

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message || `Failed to verify organization: ${response.statusText}`);
  }

  return response.json();
}
