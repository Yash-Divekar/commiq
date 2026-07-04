/**
 * Action Selectors
 * ================
 * Selector hooks for accessing action store state
 */

import { useMemo } from 'react';
import { useActionStore } from '../actionStore';
import type { WorkflowAction } from '../../_lib/types';

// Stable empty array reference
const EMPTY_ACTIONS: WorkflowAction[] = [];

/**
 * Select all actions
 */
export function useActions(): WorkflowAction[] {
    return useActionStore((state) => state.actions);
}

/**
 * Select actions for a specific node (memoized)
 */
export function useNodeActions(nodeId: string): WorkflowAction[] {
    const actions = useActions();
    return useMemo(
        () => actions.filter((a) => a.from_message_id === nodeId),
        [actions, nodeId]
    );
}

/**
 * Select incoming actions to a node
 */
export function useIncomingActions(nodeId: string): WorkflowAction[] {
    const actions = useActions();
    return useMemo(
        () => actions.filter((a) => a.to_message_id === nodeId),
        [actions, nodeId]
    );
}

/**
 * Select an action by ID
 */
export function useActionById(id: string): WorkflowAction | undefined {
    return useActionStore((state) => state.actions.find((a) => a.id === id));
}

/**
 * Select connecting state
 */
export function useIsConnecting(): boolean {
    return useActionStore((state) => state.connectingFrom !== null);
}

/**
 * Select connection error
 */
export function useConnectionError() {
    return useActionStore((state) => state.lastConnectionError);
}
