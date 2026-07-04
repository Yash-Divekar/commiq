/**
 * Canvas Screenshot Capture Utility
 * ==================================
 * Captures ReactFlow canvas as image for workflow preview
 */

import { toPng } from 'html-to-image';
import type { ReactFlowInstance } from '@xyflow/react';

interface CaptureOptions {
    backgroundColor?: string;
    padding?: number;
    quality?: number;
    maxWidth?: number;
    maxHeight?: number;
}

interface CaptureResult {
    dataUrl: string;
    width: number;
    height: number;
    treeDepth: number;
}

const DEFAULT_OPTIONS: CaptureOptions = {
    backgroundColor: '#0f172a', // Dark slate background
    padding: 40,
    quality: 0.9,
    maxWidth: 800,
    maxHeight: 400,
};

/**
 * Calculate tree depth from nodes (for card width calculation)
 */
function calculateTreeDepth(nodes: { position: { x: number } }[]): number {
    if (nodes.length === 0) return 0;

    const xPositions = nodes.map((n) => n.position.x);
    const minX = Math.min(...xPositions);
    const maxX = Math.max(...xPositions);
    const range = maxX - minX;

    // Estimate levels based on typical horizontal spacing
    const estimatedLevels = Math.ceil(range / 250) + 1;
    return Math.min(estimatedLevels, 10); // Cap at 10 levels
}

/**
 * Capture the ReactFlow canvas viewport as PNG
 */
export async function captureCanvasImage(
    reactFlowInstance: ReactFlowInstance,
    options: CaptureOptions = {}
): Promise<CaptureResult | null> {
    const opts = { ...DEFAULT_OPTIONS, ...options };

    try {
        // Get nodes for tree depth calculation
        const nodes = reactFlowInstance.getNodes();
        const treeDepth = calculateTreeDepth(nodes);

        if (nodes.length === 0) {
            return null; // No nodes to capture
        }

        // Fit view to center all nodes
        reactFlowInstance.fitView({ padding: 0.05, duration: 0 });

        // Wait for viewport to settle
        await new Promise((resolve) => setTimeout(resolve, 100));

        // Find the React Flow viewport element
        const viewportElement = document.querySelector('.react-flow__viewport');
        if (!viewportElement) {
            console.error('[captureCanvas] Viewport element not found');
            return null;
        }

        // Get the wrapper for full capture
        const wrapperElement = document.querySelector('.react-flow') as HTMLElement;
        if (!wrapperElement) {
            console.error('[captureCanvas] Wrapper element not found');
            return null;
        }

        // Capture the canvas
        const dataUrl = await toPng(wrapperElement, {
            backgroundColor: opts.backgroundColor,
            quality: opts.quality,
            pixelRatio: 1,
            filter: (node) => {
                // Filter out controls, minimap, etc.
                const className = node.className?.toString() || '';
                if (
                    className.includes('react-flow__controls') ||
                    className.includes('react-flow__minimap') ||
                    className.includes('react-flow__panel')
                ) {
                    return false;
                }
                return true;
            },
        });

        // Get dimensions
        const rect = wrapperElement.getBoundingClientRect();
        let width = rect.width;
        let height = rect.height;

        // Scale down if too large
        if (width > opts.maxWidth!) {
            const scale = opts.maxWidth! / width;
            width = opts.maxWidth!;
            height = height * scale;
        }
        if (height > opts.maxHeight!) {
            const scale = opts.maxHeight! / height;
            height = opts.maxHeight!;
            width = width * scale;
        }

        return {
            dataUrl,
            width: Math.round(width),
            height: Math.round(height),
            treeDepth,
        };
    } catch (error) {
        console.error('[captureCanvas] Failed to capture:', error);
        return null;
    }
}

/**
 * Convert base64 data URL to Blob for upload
 */
export function dataUrlToBlob(dataUrl: string): Blob {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/png';
    const bstr = atob(arr[1]);
    const u8arr = new Uint8Array(bstr.length);

    for (let i = 0; i < bstr.length; i++) {
        u8arr[i] = bstr.charCodeAt(i);
    }

    return new Blob([u8arr], { type: mime });
}
