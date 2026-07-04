/**
 * Node Store - Main Store
 * =======================
 * Core Zustand store with Immer for workflow nodes
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { nanoid } from 'nanoid';
import type { WorkflowNode, MessageType, Position, ValidationDetail } from '../../_lib/types';
import { BASE_NODE_DIMENSIONS } from '../../_lib/constants';
import { WorkflowError, ErrorCodes, handleError } from '../../_lib/errors';
import type { NodeStore } from './nodeStore.types';
import { createDefaultNode, createWorkflowLinkNode } from './nodeFactory';
import { findFreePosition } from './nodePositioning';
import { validateNode } from './nodeValidation';

// Stable empty array for performance
const EMPTY_VALIDATION_ERRORS: ValidationDetail[] = [];

export const useNodeStore = create<NodeStore>()(
    immer((set, get) => ({
        // Initial State
        nodes: [],
        validationErrors: {},
        isLoading: false,
        error: null,

        // CRUD Operations
        addNode: (type, position) => {
            try {
                const defaultPosition = position ?? { x: 100, y: 100 };
                const freePosition = findFreePosition(get().nodes, defaultPosition);
                const node = createDefaultNode(type, freePosition);

                set((state) => {
                    state.nodes.push(node);
                    state.validationErrors[node.id] = [];
                });

                get().revalidateNode(node.id);
                return node.id;
            } catch (error) {
                const workflowError = handleError(error);
                set((state) => { state.error = workflowError; });
                throw workflowError;
            }
        },

        addWorkflowLinkNode: (targetWorkflowId, position) => {
            try {
                const defaultPosition = position ?? { x: 200, y: 200 };
                const freePosition = findFreePosition(get().nodes, defaultPosition);
                const node = createWorkflowLinkNode(targetWorkflowId, freePosition);

                set((state) => {
                    state.nodes.push(node as unknown as WorkflowNode);
                    state.validationErrors[node.id] = [];
                });

                return node.id;
            } catch (error) {
                const workflowError = handleError(error);
                set((state) => { state.error = workflowError; });
                throw workflowError;
            }
        },

        updateNode: (id, updates) => {
            try {
                set((state) => {
                    const node = state.nodes.find((n) => n.id === id);
                    if (!node) throw new WorkflowError(`Node ${id} not found`, ErrorCodes.NODE_NOT_FOUND);
                    Object.assign(node, updates, { updated_at: new Date().toISOString() });
                });
                get().revalidateNode(id);
            } catch (error) {
                set((state) => { state.error = handleError(error); });
            }
        },

        removeNode: (id) => {
            set((state) => {
                state.nodes = state.nodes.filter((n) => n.id !== id);
                delete state.validationErrors[id];
            });
        },

        updateNodePosition: (id, position) => {
            set((state) => {
                const node = state.nodes.find((n) => n.id === id);
                if (node) {
                    node.position = position;
                    node.updated_at = new Date().toISOString();
                }
            });
        },

        duplicateNode: (id) => {
            const sourceNode = get().getNodeById(id);
            if (!sourceNode) return null;

            const newId = nanoid();
            const freePosition = findFreePosition(get().nodes, {
                x: sourceNode.position.x + 50,
                y: sourceNode.position.y + 50,
            });

            const duplicatedNode: WorkflowNode = {
                ...JSON.parse(JSON.stringify(sourceNode)),
                id: newId,
                position: freePosition,
                status: 'validating',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            };

            set((state) => {
                state.nodes.push(duplicatedNode);
                state.validationErrors[newId] = [];
            });

            get().revalidateNode(newId);
            return newId;
        },

        // Bulk Operations
        setNodes: (nodes) => {
            set((state) => {
                state.nodes = nodes.map((node) => ({
                    ...node,
                    _dimensions: node._dimensions ?? BASE_NODE_DIMENSIONS,
                }));
                state.validationErrors = {};
            });
            nodes.forEach((node) => get().revalidateNode(node.id));
        },

        resetNodes: () => {
            set((state) => {
                state.nodes = [];
                state.validationErrors = {};
                state.error = null;
            });
        },

        // Validation
        setNodeStatus: (id, status) => {
            set((state) => {
                const node = state.nodes.find((n) => n.id === id);
                if (node) node.status = status;
            });
        },

        setValidationErrors: (id, errors) => {
            set((state) => {
                state.validationErrors[id] = errors;
                const node = state.nodes.find((n) => n.id === id);
                if (node) node.status = errors.length > 0 ? 'invalid' : 'valid';
            });
        },

        revalidateNode: (id) => {
            const node = get().getNodeById(id);
            if (!node) return;
            const errors = validateNode(node);
            get().setValidationErrors(id, errors);
        },

        // Selectors
        getNodeById: (id) => get().nodes.find((n) => n.id === id),

        // Error Handling
        clearError: () => set((state) => { state.error = null; }),
    }))
);

// Selector Hooks
export const useNodes = () => useNodeStore((state) => state.nodes);
export const useNodeById = (id: string) => useNodeStore((state) => state.nodes.find((n) => n.id === id));
export const useValidationErrors = (id: string) => useNodeStore((state) => state.validationErrors[id] || EMPTY_VALIDATION_ERRORS);
