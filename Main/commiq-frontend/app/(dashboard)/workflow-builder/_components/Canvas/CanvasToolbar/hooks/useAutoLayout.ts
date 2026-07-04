/**
 * Use Auto Layout Hook
 * ====================
 * Custom hook for auto-layout functionality.
 */

'use client';

import { useState, useCallback } from 'react';
import { useNodeStore, useCanvasSettingsStore } from '../../../../_store';
import { calculateTreeLayout } from '../../../../_lib/treeLayout';
import type { LayoutDirection } from '../components/AutoLayoutPopover';

// ============================================================================
// Types
// ============================================================================

interface UseAutoLayoutOptions {
    onSaveHistory: () => void;
}

interface UseAutoLayoutReturn {
    isLayouting: boolean;
    handleAutoLayout: (direction?: LayoutDirection) => void;
}

// ============================================================================
// Hook
// ============================================================================

export function useAutoLayout({ onSaveHistory }: UseAutoLayoutOptions): UseAutoLayoutReturn {
    const [isLayouting, setIsLayouting] = useState(false);

    const {
        layoutDirection,
        nodeHorizontalSpacing,
        nodeVerticalSpacing,
        nodeWidth,
        setLayoutDirection,
    } = useCanvasSettingsStore();

    const handleAutoLayout = useCallback(
        (direction: LayoutDirection = layoutDirection) => {
            const nodes = useNodeStore.getState().nodes;
            const actions = useCanvasSettingsStore.getState();
            const { actions: actionsList } = require('../../../../_store').useActionStore.getState();

            if (nodes.length === 0) return;

            onSaveHistory();
            setIsLayouting(true);

            // Calculate tree positions
            const positions = calculateTreeLayout(nodes, actionsList, {
                direction,
                horizontalSpacing: nodeHorizontalSpacing,
                verticalSpacing: nodeVerticalSpacing,
                startX: 150,
                startY: 150,
                nodeWidth: nodeWidth,
                nodeHeight: 150,
            });

            // Apply positions
            positions.forEach((position, nodeId) => {
                useNodeStore.getState().updateNodePosition(nodeId, position);
            });

            setLayoutDirection(direction);
            setIsLayouting(false);
        },
        [layoutDirection, nodeHorizontalSpacing, nodeVerticalSpacing, nodeWidth, onSaveHistory, setLayoutDirection]
    );

    return {
        isLayouting,
        handleAutoLayout,
    };
}
