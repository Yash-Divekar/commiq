/**
 * API Client Base
 * ================
 * Base HTTP client with auth and error handling
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function getAuthHeaders(): Promise<HeadersInit> {
    try {
        const token = await (window as any).Clerk?.session?.getToken();
        return {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
        };
    } catch (error) {
        console.warn('Failed to get auth token:', error);
        return { 'Content-Type': 'application/json' };
    }
}

export async function handleResponse<T>(response: Response): Promise<{ success: boolean; data?: T; error?: string; message?: string }> {
    let data: any;
    try {
        data = await response.json();
    } catch {
        data = {};
    }

    if (!response.ok) {
        let errorMessage: string;
        if (response.status === 404) {
            errorMessage = 'API endpoint not found. Please check if backend is running.';
        } else if (typeof data === 'string') {
            errorMessage = data;
        } else if (data.error && typeof data.error === 'string') {
            errorMessage = data.error;
        } else if (data.message && typeof data.message === 'string') {
            errorMessage = data.message;
        } else if (data.errors && Array.isArray(data.errors) && data.errors[0]?.message) {
            errorMessage = data.errors[0].message;
        } else {
            errorMessage = `Request failed with status ${response.status}`;
        }
        throw new Error(errorMessage);
    }

    return { success: true, data: data.data || data, message: data.message };
}

export function getApiUrl(path: string): string {
    return `${API_BASE_URL}${path}`;
}
