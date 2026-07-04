/**
 * useCanvasCapture Hook
 * =====================
 * Hook for capturing canvas screenshots during save
 */

'use client';

import { useCallback } from 'react';
import { useReactFlow } from '@xyflow/react';
import { captureCanvasImage, dataUrlToBlob } from '../_lib/canvas';

interface CaptureResult {
    previewImageUrl: string;
    treeDepth: number;
}

export function useCanvasCapture() {
    const reactFlowInstance = useReactFlow();

    const capturePreview = useCallback(async (): Promise<CaptureResult | null> => {
        if (!reactFlowInstance) {
            console.warn('[useCanvasCapture] ReactFlow instance not available');
            return null;
        }

        try {
            const result = await captureCanvasImage(reactFlowInstance);
            if (!result) return null;

            // For now, return the data URL directly
            // In production, this would upload to S3 and return the URL
            return {
                previewImageUrl: result.dataUrl,
                treeDepth: result.treeDepth,
            };
        } catch (error) {
            console.error('[useCanvasCapture] Capture failed:', error);
            return null;
        }
    }, [reactFlowInstance]);

    const captureAndUpload = useCallback(async (workflowId: string): Promise<CaptureResult | null> => {
        const result = await capturePreview();
        if (!result) return null;

        // TODO: Replace with actual upload to S3/backend
        // For now, we'll store the data URL in metadata
        // In production:
        // 1. Convert to blob: const blob = dataUrlToBlob(result.previewImageUrl);
        // 2. Upload to S3: const url = await uploadToS3(blob, `previews/${workflowId}.png`);
        // 3. Return the S3 URL

        console.log(`[useCanvasCapture] Preview captured for workflow ${workflowId}`);
        return result;
    }, [capturePreview]);

    return {
        capturePreview,
        captureAndUpload,
    };
}
