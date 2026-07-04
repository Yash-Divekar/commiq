/**
 * Node Store Types
 * ================
 * Type definitions for the node store
 */

import type { WorkflowNode, MessageType, Position, NodeStatus, ValidationDetail } from '../../_lib/types';
import type { WorkflowError } from '../../_lib/errors';

export interface NodeState {
    nodes: WorkflowNode[];
    validationErrors: Record<string, ValidationDetail[]>;
    isLoading: boolean;
    error: WorkflowError | null;
}

export interface NodeActions {
    // CRUD Operations
    addNode: (type: MessageType, position?: Position) => string;
    addWorkflowLinkNode: (targetWorkflowId?: string, position?: Position) => string;
    updateNode: (id: string, updates: Partial<WorkflowNode>) => void;
    removeNode: (id: string) => void;
    updateNodePosition: (id: string, position: Position) => void;
    duplicateNode: (id: string) => string | null;

    // Bulk Operations
    setNodes: (nodes: WorkflowNode[]) => void;
    resetNodes: () => void;

    // Validation
    setNodeStatus: (id: string, status: NodeStatus) => void;
    setValidationErrors: (id: string, errors: ValidationDetail[]) => void;
    revalidateNode: (id: string) => void;

    // Selectors
    getNodeById: (id: string) => WorkflowNode | undefined;

    // Error handling
    clearError: () => void;
}

export type NodeStore = NodeState & NodeActions;
