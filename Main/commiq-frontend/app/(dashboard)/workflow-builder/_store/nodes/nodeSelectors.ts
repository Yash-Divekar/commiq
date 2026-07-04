/**
 * Node Selectors
 * ==============
 * Selector hooks for accessing node store state
 */

import { useNodeStore } from '../nodeStore';
import type { WorkflowNode } from '../../_lib/types';

/**
 * Select all nodes
 */
export function useNodes(): WorkflowNode[] {
    return useNodeStore((state) => state.nodes);
}

/**
 * Select a node by ID
 */
export function useNodeById(id: string): WorkflowNode | undefined {
    return useNodeStore((state) => state.nodes.find((n) => n.id === id));
}

/**
 * Select nodes by type
 */
export function useNodesByType(type: string): WorkflowNode[] {
    return useNodeStore((state) => state.nodes.filter((n) => n.type === type));
}

/**
 * Select validation errors for a node
 */
export function useNodeValidationErrors(nodeId: string) {
    return useNodeStore((state) => state.validationErrors[nodeId] || []);
}

/**
 * Select loading state
 */
export function useNodeLoading(): boolean {
    return useNodeStore((state) => state.isLoading);
}

/**
 * Select error state
 */
export function useNodeError() {
    return useNodeStore((state) => state.error);
}
