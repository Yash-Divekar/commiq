/**
 * WhatsApp Workflow Builder - Store Index
 * ========================================
 * Central export for all workflow stores and utilities.
 */

// Re-export all stores
export { useNodeStore, useNodes, useNodeById, useValidationErrors } from './nodeStore';
export {
    useActionStore,
    useActions,
    useActionsForNode,
    useConnectingFrom,
    useLastConnectionError,
} from './actionStore';
export {
    useSelectionStore,
    useSelectedNodeId,
    useSelectedNode,
    useSelectedActionId,
    useIsNodeSelected,
} from './selectionStore';
export {
    useMetadataStore,
    useMetadata,
    useWorkflowName,
    useWorkflowMode,
    useTriggers,
    useIsDirty,
} from './metadataStore';
export {
    useCanvasSettingsStore,
    useShowMinimap,
    useDefaultZoom,
    useShowGrid,
    useSnapToGrid,
    useShowTriggers,
    useTriggerPosition,
    useLayoutDirection,
    useNodeSpacing,
    useEdgeLineStyle,
    useEdgeAnimated,
    useEdgePathType,
    useEdgeStrokeWidth,
    useEdgeColor,
    useNodeCornerRadius,
    useNodeShadow,
    useShowNodeBorder,
    useNodeWidth,
} from './canvasSettingsStore';
export type { EdgeLineStyle, EdgePathType, NodeCornerRadius, NodeShadow } from './canvasSettingsStore';

// Re-export types
export type {
    WorkflowNode,
    WorkflowAction,
    WorkflowMetadata,
    WorkflowMode,
    WorkflowState,
    MessageType,
    InteractiveSubtype,
    NodeStatus,
    ValidationDetail,
    Position,
} from '../_lib/types';

// ============================================================================
// Workflow State Utilities
// ============================================================================

import { useNodeStore } from './nodeStore';
import { useActionStore } from './actionStore';
import { useMetadataStore } from './metadataStore';
import { useSelectionStore } from './selectionStore';
import type { WorkflowState } from '../_lib/types';

/**
 * Get complete workflow state for saving
 */
export const getWorkflowState = (): WorkflowState => {
    const nodes = useNodeStore.getState().nodes.map((n) => {
        // Remove computed properties
        const { _dimensions, _actions, ...nodeData } = n;
        return nodeData;
    });

    const actions = useActionStore.getState().actions;
    const metadata = useMetadataStore.getState().metadata;

    return { nodes: nodes as WorkflowState['nodes'], actions, metadata };
};

/**
 * Set complete workflow state (for loading)
 */
export const setWorkflowState = ({ nodes, actions, metadata }: Partial<WorkflowState>) => {
    if (nodes) {
        useNodeStore.getState().setNodes(nodes);
    }
    if (actions) {
        useActionStore.getState().setActions(actions);
    }
    if (metadata) {
        useMetadataStore.getState().setMetadata(metadata);
    }
};

/**
 * Reset all stores to initial state
 */
export const resetWorkflowState = () => {
    useNodeStore.getState().resetNodes();
    useActionStore.getState().resetActions();
    useMetadataStore.getState().resetMetadata();
    useSelectionStore.getState().clearSelection();
};

/**
 * Check if workflow has any unsaved changes
 */
export const hasUnsavedChanges = (): boolean => {
    return useMetadataStore.getState().isDirty;
};
