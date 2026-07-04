/**
 * useWorkflow Hook (Refactored)
 * =============================
 * Main hook integrating React Flow with Zustand stores
 */

'use client';

import { useCallback, useMemo } from 'react';
import type { Node, Edge, OnNodesChange, OnEdgesChange, OnConnect, Connection, NodeChange, EdgeChange } from '@xyflow/react';
import { useNodeStore, useNodes, useValidationErrors } from '../../_store/nodeStore';
import { useActionStore, useActions } from '../../_store/actionStore';
import { useSelectionStore } from '../../_store/selectionStore';
import { useCanvasSettingsStore } from '../../_store/canvasSettingsStore';
import { useMetadataStore } from '../../_store/metadataStore';
import type { MessageType, Position, FlowNodeData, TriggerNodeData } from '../../_lib/types';
import { toFlowNodes, type FlowNode } from './useFlowNodes';
import { toFlowEdges, type FlowEdge } from './useFlowEdges';
import { createTriggerNodes } from './useTriggerNodes';
import { createTriggerEdges } from './useTriggerEdges';
import { handleNodeChanges } from './useNodeChanges';

export type { FlowNode, FlowEdge };

export function useWorkflow() {
    // Store data
    const nodes = useNodes();
    const actions = useActions();
    const validationErrors = useNodeStore((state) => state.validationErrors);
    const { selectNode, selectedNodeId, clearSelection } = useSelectionStore();
    const { startConnection, finishConnection, cancelConnection, connectingFrom, cleanupActionsForNode } = useActionStore();
    const { updateNodePosition, addNode, removeNode, updateNode } = useNodeStore();
    const { addAction } = useActionStore();

    // Trigger settings
    const triggers = useMetadataStore((state) => state.metadata.triggers || []);
    const showTriggers = useCanvasSettingsStore((state) => state.showTriggers);
    const triggerSpacing = useCanvasSettingsStore((state) => state.triggerSpacing);

    // Convert to React Flow format
    const flowNodes = useMemo<FlowNode[]>(() => {
        const messageNodes = toFlowNodes(nodes, actions, validationErrors, selectedNodeId);
        if (showTriggers && triggers.length > 0) {
            const triggerNodes = createTriggerNodes(triggers, nodes, triggerSpacing);
            return [...messageNodes, ...triggerNodes as unknown as FlowNode[]];
        }
        return messageNodes;
    }, [nodes, actions, validationErrors, selectedNodeId, showTriggers, triggers, triggerSpacing]);

    const flowEdges = useMemo<FlowEdge[]>(() => {
        const actionEdges = toFlowEdges(actions);
        if (showTriggers && triggers.length > 0) {
            const triggerEdges = createTriggerEdges(triggers, nodes);
            return [...triggerEdges, ...actionEdges];
        }
        return actionEdges;
    }, [actions, showTriggers, triggers, nodes]);

    // Node change handler
    const onNodesChange: OnNodesChange = useCallback((changes: NodeChange[]) => {
        const { connectingActionId, connectingFromNodeId, cancelConnecting } = useSelectionStore.getState();
        const { preventNodeOverlap, nodeWidth } = useCanvasSettingsStore.getState();
        const { updateAction } = useActionStore.getState();

        handleNodeChanges(changes, {
            nodes, nodeWidth, preventNodeOverlap, selectedNodeId,
            connectingActionId, connectingFromNodeId,
            updateNodePosition, removeNode, selectNode, clearSelection,
            cleanupActionsForNode, updateAction, cancelConnecting,
        });
    }, [nodes, selectedNodeId, updateNodePosition, selectNode, clearSelection, removeNode, cleanupActionsForNode]);

    // Edge change handler
    const onEdgesChange: OnEdgesChange = useCallback((changes: EdgeChange[]) => {
        const { updateAction } = useActionStore.getState();
        for (const change of changes) {
            if (change.type === 'remove' && !change.id.startsWith('trigger-edge-')) {
                updateAction(change.id, { to_message_id: undefined });
            }
        }
    }, []);

    // Connection handler
    const onConnect: OnConnect = useCallback((connection: Connection) => {
        if (!connection.source || !connection.target) return;

        if (connection.sourceHandle) {
            const { updateAction } = useActionStore.getState();
            updateAction(connection.sourceHandle, { to_message_id: connection.target });
        } else if (connectingFrom) {
            finishConnection(connection.target);
        } else {
            const actionId = addAction(connection.source, 'reply');
            startConnection(connection.source, actionId);
            finishConnection(connection.target);
        }
    }, [connectingFrom, finishConnection, addAction, startConnection]);

    const handleAddNode = useCallback((type: MessageType, position?: Position) => addNode(type, position), [addNode]);

    const onPaneClick = useCallback(() => {
        clearSelection();
        if (connectingFrom) cancelConnection();
    }, [clearSelection, connectingFrom, cancelConnection]);

    return {
        nodes: flowNodes,
        edges: flowEdges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        onPaneClick,
        addNode: handleAddNode,
        updateNode,
        removeNode,
        selectedNodeId,
        selectNode,
        clearSelection,
        connectingFrom,
        startConnection,
        finishConnection,
        cancelConnection,
    };
}
