/**
 * useSaveWorkflow Hook (Modular)
 * ===============================
 * Main hook for saving and publishing workflows
 * Now includes canvas screenshot capture
 */

'use client';

import { useState, useCallback } from 'react';
import { useReactFlow } from '@xyflow/react';
import { toast } from 'sonner';
import { workflowApi } from '../../_lib/api/workflow-api';
import { getWorkflowState } from '../../_store';
import { useMetadataStore } from '../../_store/metadataStore';
import { validateWorkflow } from './validation';
import { transformToPayload } from './transform';
import { captureCanvasImage } from '../../_lib/canvas';

interface SaveWorkflowOptions {
    showToast?: boolean;
    validateBeforeSave?: boolean;
    capturePreview?: boolean;
}

interface SaveWorkflowResult {
    success: boolean;
    workflowId?: string;
    error?: string;
    validationErrors?: string[];
}

export function useSaveWorkflow() {
    const [isSaving, setIsSaving] = useState(false);
    const [lastError, setLastError] = useState<string | null>(null);
    const { markClean } = useMetadataStore();

    // Get ReactFlow instance for canvas capture
    let reactFlowInstance: ReturnType<typeof useReactFlow> | null = null;
    try {
        reactFlowInstance = useReactFlow();
    } catch {
        // Not inside ReactFlowProvider - that's okay, just won't capture
    }

    const captureAndUploadPreview = useCallback(async (workflowId: string): Promise<void> => {
        if (!reactFlowInstance) {
            console.log('[useSaveWorkflow] ReactFlow instance not available, skipping preview capture');
            return;
        }

        try {
            // Fit view before capture
            reactFlowInstance.fitView({ padding: 0.2, duration: 0 });
            await new Promise(resolve => setTimeout(resolve, 150));

            // Capture canvas
            const captureResult = await captureCanvasImage(reactFlowInstance);
            if (!captureResult) {
                console.log('[useSaveWorkflow] No capture result, skipping upload');
                return;
            }

            // Upload to backend
            const uploadResult = await workflowApi.uploadPreview(
                workflowId,
                captureResult.dataUrl,
                captureResult.treeDepth
            );

            if (uploadResult.success) {
                // Update workflow metadata with preview URL
                const previewData = uploadResult.data as { previewImageUrl: string; treeDepth: number };
                await workflowApi.updateWorkflow(workflowId, {
                    metadata: previewData,
                } as any);
                console.log(`[useSaveWorkflow] Preview saved: ${previewData.previewImageUrl}`);
            } else {
                console.error('[useSaveWorkflow] Preview upload failed:', uploadResult.error);
            }
        } catch (error) {
            console.error('[useSaveWorkflow] Preview capture error:', error);
            // Don't fail the save, preview is optional
        }
    }, [reactFlowInstance]);

    const saveWorkflow = useCallback(
        async (options: SaveWorkflowOptions = {}): Promise<SaveWorkflowResult> => {
            const { showToast = true, validateBeforeSave = true, capturePreview = true } = options;

            try {
                setIsSaving(true);
                setLastError(null);

                const state = getWorkflowState();

                // Validate
                if (validateBeforeSave) {
                    const validation = validateWorkflow();
                    if (!validation.valid) {
                        const errorMessage = validation.errors.join('; ');
                        setLastError(errorMessage);

                        if (showToast) {
                            toast.error('Validation Failed', {
                                description: validation.errors[0],
                                duration: 5000,
                            });
                        }

                        return { success: false, error: errorMessage, validationErrors: validation.errors };
                    }
                }

                // Transform and save
                const payload = transformToPayload(state);
                const response = await workflowApi.createWorkflow(payload);

                if (response.success) {
                    const workflowId = response.data.id;
                    markClean();

                    // Capture and upload preview (non-blocking)
                    if (capturePreview) {
                        captureAndUploadPreview(workflowId).catch(err => {
                            console.error('[useSaveWorkflow] Background preview capture failed:', err);
                        });
                    }

                    if (showToast) {
                        toast.success('Workflow Saved', {
                            description: `"${state.metadata.name}" saved as draft`,
                        });
                    }
                    return { success: true, workflowId };
                } else {
                    throw new Error(response.error || 'Failed to save');
                }
            } catch (error: unknown) {
                const errorMessage = error instanceof Error ? error.message : 'Unexpected error';
                setLastError(errorMessage);

                if (options.showToast !== false) {
                    toast.error('Save Failed', { description: errorMessage });
                }

                return { success: false, error: errorMessage };
            } finally {
                setIsSaving(false);
            }
        },
        [markClean, captureAndUploadPreview]
    );

    const publishWorkflow = useCallback(
        async (workflowId?: string): Promise<SaveWorkflowResult> => {
            try {
                setIsSaving(true);

                let id = workflowId;
                if (!id) {
                    const saveResult = await saveWorkflow({ showToast: false, capturePreview: true });
                    if (!saveResult.success) {
                        toast.error('Cannot Publish', { description: saveResult.error });
                        return saveResult;
                    }
                    id = saveResult.workflowId!;
                }

                const response = await workflowApi.publishWorkflow(id);

                if (response.success) {
                    toast.success('Workflow Published', {
                        description: 'Your workflow is now live',
                    });
                    return { success: true, workflowId: id };
                } else {
                    throw new Error(response.error || 'Failed to publish');
                }
            } catch (error: unknown) {
                const errorMessage = error instanceof Error ? error.message : 'Publish failed';
                toast.error('Publish Failed', { description: errorMessage });
                return { success: false, error: errorMessage };
            } finally {
                setIsSaving(false);
            }
        },
        [saveWorkflow]
    );

    return {
        isSaving,
        lastError,
        saveWorkflow,
        publishWorkflow,
        validateWorkflow,
    };
}
