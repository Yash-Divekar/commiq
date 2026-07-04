/**
 * Action Store - Main Store
 * =========================
 * Core Zustand store with Immer for workflow actions/connections
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { WorkflowAction } from '../../_lib/types';
import {
    ConnectionError,
    ErrorCodes,
    handleError,
    createSelfConnectionError,
    createDuplicateConnectionError,
    createActionAlreadyConnectedError,
} from '../../_lib/errors';
import type { ActionStore } from './actionStore.types';
import { createDefaultAction } from './actionFactory';

// Stable empty array
const EMPTY_ACTIONS: WorkflowAction[] = [];

export const useActionStore = create<ActionStore>()(
    immer((set, get) => ({
        // Initial State
        actions: [],
        connectingFrom: null,
        lastConnectionError: null,
        isLoading: false,

        // Connection Flow
        startConnection: (fromNodeId, actionId) => {
            set((state) => {
                state.connectingFrom = { fromNodeId, actionId };
                state.lastConnectionError = null;
            });
        },

        finishConnection: (toNodeId) => {
            const { connectingFrom, actions } = get();
            if (!connectingFrom) return false;

            const { fromNodeId, actionId } = connectingFrom;

            // Prevent self-connection
            if (fromNodeId === toNodeId) {
                set((state) => {
                    state.lastConnectionError = createSelfConnectionError(fromNodeId);
                    state.connectingFrom = null;
                });
                return false;
            }

            // Check if already connected
            const action = actions.find((a) => a.id === actionId);
            if (action?.to_message_id) {
                set((state) => {
                    state.lastConnectionError = createActionAlreadyConnectedError(actionId);
                    state.connectingFrom = null;
                });
                return false;
            }

            // Check for duplicates
            if (actions.some((a) => a.id !== actionId && a.from_message_id === fromNodeId && a.to_message_id === toNodeId)) {
                set((state) => {
                    state.lastConnectionError = createDuplicateConnectionError(fromNodeId, toNodeId);
                    state.connectingFrom = null;
                });
                return false;
            }

            set((state) => {
                const actionToUpdate = state.actions.find((a) => a.id === actionId);
                if (actionToUpdate) {
                    actionToUpdate.to_message_id = toNodeId;
                    actionToUpdate.updated_at = new Date().toISOString();
                }
                state.connectingFrom = null;
                state.lastConnectionError = null;
            });

            return true;
        },

        cancelConnection: () => set((state) => { state.connectingFrom = null; }),
        clearConnectionError: () => set((state) => { state.lastConnectionError = null; }),

        // CRUD Operations
        addAction: (fromNodeId, actionType = 'reply') => {
            const action = createDefaultAction(fromNodeId, actionType);
            set((state) => { state.actions.push(action); });
            return action.id;
        },

        updateAction: (id, updates) => {
            const { actions } = get();
            const actionToUpdate = actions.find((a) => a.id === id);

            if (updates.to_message_id && actionToUpdate) {
                const duplicateExists = actions.some(
                    (a) => a.id !== id && a.from_message_id === actionToUpdate.from_message_id && a.to_message_id === updates.to_message_id
                );
                if (duplicateExists) {
                    set((state) => {
                        state.lastConnectionError = createDuplicateConnectionError(actionToUpdate.from_message_id, updates.to_message_id!);
                    });
                    return;
                }
            }

            set((state) => {
                const idx = state.actions.findIndex((a) => a.id === id);
                if (idx !== -1) {
                    Object.assign(state.actions[idx], updates, { updated_at: new Date().toISOString() });
                    state.lastConnectionError = null;
                }
            });
        },

        removeAction: (id) => set((state) => { state.actions = state.actions.filter((a) => a.id !== id); }),

        reorderNodeActions: (nodeId, reorderedActions) => {
            set((state) => {
                const otherActions = state.actions.filter((a) => a.from_message_id !== nodeId);
                state.actions = [...otherActions, ...reorderedActions];
            });
        },

        // Bulk Operations
        setActions: (actions) => set((state) => { state.actions = actions; }),
        resetActions: () => set((state) => { state.actions = []; state.connectingFrom = null; state.lastConnectionError = null; }),

        // Node Cleanup
        cleanupActionsForNode: (nodeId) => {
            set((state) => {
                state.actions = state.actions.filter((a) => a.from_message_id !== nodeId);
                state.actions.forEach((a) => {
                    if (a.to_message_id === nodeId) {
                        a.to_message_id = undefined;
                        a.updated_at = new Date().toISOString();
                    }
                });
            });
        },

        // Selectors
        getActionById: (id) => get().actions.find((a) => a.id === id),
        getActionsForNode: (nodeId) => get().actions.filter((a) => a.from_message_id === nodeId),
        getIncomingActions: (nodeId) => get().actions.filter((a) => a.to_message_id === nodeId),
        getOutgoingActions: (nodeId) => get().actions.filter((a) => a.from_message_id === nodeId && a.to_message_id),
    }))
);

// Selector Hooks
export const useActions = () => useActionStore((state) => state.actions);
export const useActionsForNode = (nodeId: string) => {
    const actions = useActionStore((state) => state.actions);
    const filtered = actions.filter((a) => a.from_message_id === nodeId);
    return filtered.length > 0 ? filtered : EMPTY_ACTIONS;
};
export const useConnectingFrom = () => useActionStore((state) => state.connectingFrom);
export const useLastConnectionError = () => useActionStore((state) => state.lastConnectionError);
