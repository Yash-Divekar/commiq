/**
 * useWorkflows Hook
 * =================
 * Data fetching hook for workflow list
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { workflowApi } from '../../workflow-builder/_lib/api/workflow-api';
import type {
    WorkflowListItem,
    UseWorkflowsOptions,
    UseWorkflowsReturn,
} from '../_types/workflow-list.types';

const DEFAULT_LIMIT = 50;

export function useWorkflows(options: UseWorkflowsOptions = {}): UseWorkflowsReturn {
    const [workflows, setWorkflows] = useState<WorkflowListItem[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const hasFetched = useRef(false);

    const { status, page = 1, limit = DEFAULT_LIMIT } = options;

    const fetchWorkflows = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await workflowApi.listWorkflows({
                status,
                page,
                limit,
            });

            if (response.success && response.data) {
                const data = response.data as any;
                // Handle both array and paginated response formats
                const workflowList = Array.isArray(data) ? data : (data.workflows || []);
                setWorkflows(workflowList);
                setTotal(Array.isArray(data) ? data.length : (data.pagination?.total || workflowList.length));
            } else {
                setError(response.error || 'Failed to fetch workflows');
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : 'An error occurred';
            setError(message);
            console.error('[useWorkflows] Fetch error:', err);
        } finally {
            setIsLoading(false);
        }
    }, [status, page, limit]);

    useEffect(() => {
        // Only fetch on client side to avoid hydration mismatch
        if (typeof window !== 'undefined' && !hasFetched.current) {
            hasFetched.current = true;
            fetchWorkflows();
        }
    }, [fetchWorkflows]);

    return {
        workflows,
        total,
        isLoading,
        error,
        refetch: fetchWorkflows,
    };
}
