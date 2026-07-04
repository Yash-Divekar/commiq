/**
 * WhatsApp Workflow Builder - Canvas Toolbar
 * =====================================================
 * Clean modular toolbar with node type buttons,
 * layout controls, settings, and undo/redo.
 */

'use client';

import { useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { useWorkflow } from '../../../_hooks/useWorkflow';
import { useNodeStore, useActionStore, useCanvasSettingsStore } from '../../../_store';
import { calculateTreeLayout } from '../../../_lib/treeLayout';
import { CanvasSettingsDialog } from '../CanvasSettings';
import { NodeTypeButtons } from './components/NodeTypeButtons';
import { AutoLayoutPopover, type LayoutDirection } from './components/AutoLayoutPopover';
import { UndoRedoButtons } from './components/UndoRedoButtons';
import { SaveButton } from './components/SaveButton';
import { useHistory } from './hooks';
import type { MessageType } from '../../../_lib/types';

// ============================================================================
// Toolbar Component
// ============================================================================

export function CanvasToolbar() {
    const { addNode } = useWorkflow();

    const {
        layoutDirection,
        setLayoutDirection,
        nodeHorizontalSpacing,
        setNodeHorizontalSpacing,
        nodeVerticalSpacing,
        setNodeVerticalSpacing,
        nodeWidth,
        toggleMinimap,
    } = useCanvasSettingsStore();

    // History management
    const { canUndo, canRedo, saveToHistory, handleUndo, handleRedo } = useHistory({
        onToggleMinimap: toggleMinimap,
    });

    const handleAddNode = useCallback(
        (type: MessageType) => {
            saveToHistory();
            addNode(type);
        },
        [addNode, saveToHistory]
    );

    const handleAddWorkflowLinkNode = useCallback(() => {
        saveToHistory();
        useNodeStore.getState().addWorkflowLinkNode();
    }, [saveToHistory]);

    // Tree-based auto layout
    const handleAutoLayout = useCallback(
        (direction: LayoutDirection = layoutDirection) => {
            const nodes = useNodeStore.getState().nodes;
            const actions = useActionStore.getState().actions;

            if (nodes.length === 0) return;

            saveToHistory();

            const positions = calculateTreeLayout(nodes, actions, {
                direction,
                horizontalSpacing: nodeHorizontalSpacing,
                verticalSpacing: nodeVerticalSpacing,
                startX: 150,
                startY: 150,
                nodeWidth: nodeWidth,
                nodeHeight: 150,
            });

            positions.forEach((position, nodeId) => {
                useNodeStore.getState().updateNodePosition(nodeId, position);
            });

            setLayoutDirection(direction);
        },
        [layoutDirection, nodeHorizontalSpacing, nodeVerticalSpacing, nodeWidth, saveToHistory, setLayoutDirection]
    );

    return (
        <div
            className={cn(
                'flex items-center justify-between py-2',
                'bg-card border-b border-border relative z-50'
            )}
        >
            {/* Left: Node Type Buttons */}
            <NodeTypeButtons onAddNode={handleAddNode} onAddWorkflowLink={handleAddWorkflowLinkNode} className="flex-1 px-3" />

            {/* Right: Actions */}
            <div
                className="flex items-center justify-center gap-1.5 shrink-0 border-l border-border"
                style={{ width: 'var(--builder-properties-pannel-width)' }}
            >
                <AutoLayoutPopover
                    layoutDirection={layoutDirection}
                    nodeHorizontalSpacing={nodeHorizontalSpacing}
                    nodeVerticalSpacing={nodeVerticalSpacing}
                    isLayouting={false}
                    onApplyLayout={handleAutoLayout}
                    onDirectionChange={setLayoutDirection}
                    onHorizontalSpacingChange={setNodeHorizontalSpacing}
                    onVerticalSpacingChange={setNodeVerticalSpacing}
                />

                <CanvasSettingsDialog />

                <Separator orientation="vertical" className="h-6" />

                <UndoRedoButtons
                    canUndo={canUndo}
                    canRedo={canRedo}
                    onUndo={handleUndo}
                    onRedo={handleRedo}
                />

                <Separator orientation="vertical" className="h-6" />

                <SaveButton />
            </div>
        </div>
    );
}
