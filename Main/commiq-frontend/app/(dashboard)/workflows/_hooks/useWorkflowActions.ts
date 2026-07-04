/**
 * useWorkflowActions Hook
 * =======================
 * Handles workflow CRUD operations with dev mode support
 */

'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { workflowApi } from '../../workflow-builder/_lib/api/workflow-api';
import type { WorkflowStatus } from '../_types/workflow-list.types';

// Set to true to use mock actions during development
const USE_MOCK_MODE = true;

interface DeleteTarget {
    id: string;
    name: string;
}

export function useWorkflowActions(refetch: () => Promise<void>) {
    const router = useRouter();
    const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isToggling, setIsToggling] = useState<string | null>(null);

    const handleEdit = useCallback((id: string) => {
        router.push(`/workflow-builder?id=${id}`);
    }, [router]);

    const handleCreate = useCallback(() => {
        router.push('/workflow-builder');
    }, [router]);

    const handleToggleActive = useCallback(async (id: string, currentStatus: WorkflowStatus) => {
        setIsToggling(id);
        try {
            if (USE_MOCK_MODE) {
                await new Promise(resolve => setTimeout(resolve, 500));
                console.log(`[Mock] Toggling workflow ${id} from ${currentStatus}`);
            } else {
                if (currentStatus === 'PUBLISHED') {
                    await workflowApi.archiveWorkflow(id);
                } else {
                    await workflowApi.publishWorkflow(id);
                }
            }
            await refetch();
        } catch (error) {
            console.error('[useWorkflowActions] Toggle failed:', error);
        } finally {
            setIsToggling(null);
        }
    }, [refetch]);

    const handleDeleteClick = useCallback((id: string, name: string) => {
        setDeleteTarget({ id, name });
    }, []);

    const handleDeleteConfirm = useCallback(async () => {
        if (!deleteTarget) return;

        setIsDeleting(true);
        try {
            if (USE_MOCK_MODE) {
                await new Promise(resolve => setTimeout(resolve, 500));
                console.log(`[Mock] Deleting workflow ${deleteTarget.id}`);
            } else {
                await workflowApi.deleteWorkflow(deleteTarget.id);
            }
            await refetch();
            setDeleteTarget(null);
        } catch (error) {
            console.error('[useWorkflowActions] Delete failed:', error);
        } finally {
            setIsDeleting(false);
        }
    }, [deleteTarget, refetch]);

    const handleDeleteCancel = useCallback(() => {
        setDeleteTarget(null);
    }, []);

    return {
        handleEdit,
        handleCreate,
        handleToggleActive,
        handleDeleteClick,
        handleDeleteConfirm,
        handleDeleteCancel,
        deleteTarget,
        isDeleting,
        isToggling,
    };
}
