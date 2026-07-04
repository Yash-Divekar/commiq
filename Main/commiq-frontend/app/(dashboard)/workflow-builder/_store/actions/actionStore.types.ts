/**
 * Action Store Types
 * ==================
 * Type definitions for the action store
 */

import type { WorkflowAction, ActionType, ConnectionState } from '../../_lib/types';
import type { ConnectionError } from '../../_lib/errors';

export interface ActionState {
    actions: WorkflowAction[];
    connectingFrom: ConnectionState | null;
    lastConnectionError: ConnectionError | null;
    isLoading: boolean;
}

export interface ActionActions {
    // Connection Flow
    startConnection: (fromNodeId: string, actionId: string) => void;
    finishConnection: (toNodeId: string) => boolean;
    cancelConnection: () => void;
    clearConnectionError: () => void;

    // CRUD Operations
    addAction: (fromNodeId: string, actionType?: ActionType) => string;
    updateAction: (id: string, updates: Partial<WorkflowAction>) => void;
    removeAction: (id: string) => void;
    reorderNodeActions: (nodeId: string, reorderedActions: WorkflowAction[]) => void;

    // Bulk Operations
    setActions: (actions: WorkflowAction[]) => void;
    resetActions: () => void;

    // Node Cleanup
    cleanupActionsForNode: (nodeId: string) => void;

    // Selectors
    getActionById: (id: string) => WorkflowAction | undefined;
    getActionsForNode: (nodeId: string) => WorkflowAction[];
    getIncomingActions: (nodeId: string) => WorkflowAction[];
    getOutgoingActions: (nodeId: string) => WorkflowAction[];
}

export type ActionStore = ActionState & ActionActions;
