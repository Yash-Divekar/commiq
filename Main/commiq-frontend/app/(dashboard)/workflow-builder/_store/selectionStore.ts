/**
 * WhatsApp Workflow Builder - Selection Store
 * ============================================
 * Zustand store for managing selection state.
 */

import { create } from 'zustand';
import type { WorkflowNode, WorkflowAction } from '../_lib/types';

// ============================================================================
// Store State Interface
// ============================================================================

interface SelectionState {
    selectedNodeId: string | null;
    selectedNode: WorkflowNode | null;
    selectedActionId: string | null;
    selectedAction: WorkflowAction | null;
    // Click-to-connect state
    connectingActionId: string | null;
    connectingFromNodeId: string | null;
}

// ============================================================================
// Store Actions Interface
// ============================================================================

interface SelectionActions {
    selectNode: (nodeId: string | null, node?: WorkflowNode | null) => void;
    selectAction: (actionId: string | null, action?: WorkflowAction | null) => void;
    clearSelection: () => void;
    updateSelectedNode: (updates: Partial<WorkflowNode>) => void;
    // Click-to-connect actions
    startConnecting: (actionId: string, fromNodeId: string) => void;
    cancelConnecting: () => void;
    isConnecting: () => boolean;
}

// ============================================================================
// Store Implementation
// ============================================================================

export const useSelectionStore = create<SelectionState & SelectionActions>()((set, get) => ({
    // Initial State
    selectedNodeId: null,
    selectedNode: null,
    selectedActionId: null,
    selectedAction: null,
    connectingActionId: null,
    connectingFromNodeId: null,

    // ========================================================================
    // Actions
    // ========================================================================

    selectNode: (nodeId, node = null) => {
        set({
            selectedNodeId: nodeId,
            selectedNode: node,
            selectedActionId: null,
            selectedAction: null,
        });
    },

    selectAction: (actionId, action = null) => {
        set({
            selectedNodeId: null,
            selectedNode: null,
            selectedActionId: actionId,
            selectedAction: action,
        });
    },

    clearSelection: () => {
        set({
            selectedNodeId: null,
            selectedNode: null,
            selectedActionId: null,
            selectedAction: null,
        });
    },

    updateSelectedNode: (updates) => {
        set((state) => ({
            selectedNode: state.selectedNode ? { ...state.selectedNode, ...updates } : null,
        }));
    },

    // Click-to-connect
    startConnecting: (actionId, fromNodeId) => {
        set({
            connectingActionId: actionId,
            connectingFromNodeId: fromNodeId,
        });
    },

    cancelConnecting: () => {
        set({
            connectingActionId: null,
            connectingFromNodeId: null,
        });
    },

    isConnecting: () => {
        return get().connectingActionId !== null;
    },
}));

// ============================================================================
// Selector Hooks
// ============================================================================

export const useSelectedNodeId = () => useSelectionStore((state) => state.selectedNodeId);
export const useSelectedNode = () => useSelectionStore((state) => state.selectedNode);
export const useSelectedActionId = () => useSelectionStore((state) => state.selectedActionId);
export const useIsNodeSelected = (nodeId: string) =>
    useSelectionStore((state) => state.selectedNodeId === nodeId);
export const useConnectingActionId = () => useSelectionStore((state) => state.connectingActionId);
export const useConnectingFromNodeId = () => useSelectionStore((state) => state.connectingFromNodeId);



