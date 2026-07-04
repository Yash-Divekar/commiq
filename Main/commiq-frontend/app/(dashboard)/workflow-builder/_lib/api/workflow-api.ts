/**
 * Workflow API Service (Refactored)
 * ==================================
 * Frontend API integration for workflow operations
 */

import { getAuthHeaders, handleResponse, getApiUrl } from './apiClient';
import type { CreateWorkflowPayload, ApiResponse, ListWorkflowsParams, UpdateWorkflowPayload } from './api.types';

class WorkflowApiService {
    async createWorkflow(payload: CreateWorkflowPayload): Promise<ApiResponse> {
        try {
            const response = await fetch(getApiUrl('/workflows'), {
                method: 'POST',
                headers: await getAuthHeaders(),
                credentials: 'include',
                body: JSON.stringify(payload),
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to create workflow' };
        }
    }

    async listWorkflows(params?: ListWorkflowsParams): Promise<ApiResponse> {
        try {
            const query = params ? new URLSearchParams(
                Object.entries(params).filter(([_, v]) => v !== undefined) as [string, string][]
            ).toString() : '';
            const response = await fetch(getApiUrl(`/workflows${query ? `?${query}` : ''}`), {
                method: 'GET',
                headers: await getAuthHeaders(),
                credentials: 'include',
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to fetch workflows' };
        }
    }

    async getWorkflowById(id: string, complete = false): Promise<ApiResponse> {
        try {
            const response = await fetch(getApiUrl(`/workflows/${id}?complete=${complete}`), {
                method: 'GET',
                headers: await getAuthHeaders(),
                credentials: 'include',
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to fetch workflow' };
        }
    }

    async updateWorkflow(id: string, updates: UpdateWorkflowPayload): Promise<ApiResponse> {
        try {
            const response = await fetch(getApiUrl(`/workflows/${id}`), {
                method: 'PATCH',
                headers: await getAuthHeaders(),
                credentials: 'include',
                body: JSON.stringify(updates),
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to update workflow' };
        }
    }

    async deleteWorkflow(id: string): Promise<ApiResponse> {
        try {
            const response = await fetch(getApiUrl(`/workflows/${id}`), {
                method: 'DELETE',
                headers: await getAuthHeaders(),
                credentials: 'include',
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to delete workflow' };
        }
    }

    async publishWorkflow(id: string): Promise<ApiResponse> {
        try {
            const response = await fetch(getApiUrl(`/workflows/${id}/publish`), {
                method: 'POST',
                headers: await getAuthHeaders(),
                credentials: 'include',
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to publish workflow' };
        }
    }

    async archiveWorkflow(id: string): Promise<ApiResponse> {
        try {
            const response = await fetch(getApiUrl(`/workflows/${id}/archive`), {
                method: 'POST',
                headers: await getAuthHeaders(),
                credentials: 'include',
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to archive workflow' };
        }
    }

    async duplicateWorkflow(id: string, newName?: string): Promise<ApiResponse> {
        try {
            const response = await fetch(getApiUrl(`/workflows/${id}/duplicate`), {
                method: 'POST',
                headers: await getAuthHeaders(),
                credentials: 'include',
                body: JSON.stringify({ name: newName }),
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to duplicate workflow' };
        }
    }

    async uploadPreview(workflowId: string, imageData: string, treeDepth?: number): Promise<ApiResponse> {
        try {
            const response = await fetch(getApiUrl('/workflows/preview/upload'), {
                method: 'POST',
                headers: await getAuthHeaders(),
                credentials: 'include',
                body: JSON.stringify({ workflowId, imageData, treeDepth }),
            });
            return handleResponse(response);
        } catch (error: any) {
            return { success: false, error: error.message || 'Failed to upload preview' };
        }
    }
}

export const workflowApi = new WorkflowApiService();
export type { CreateWorkflowPayload, ApiResponse } from './api.types';

