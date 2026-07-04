/**
 * Node Change Handler
 * ===================
 * Handles React Flow node change events
 */

import type { NodeChange } from '@xyflow/react';
import type { WorkflowNode, Position } from '../../_lib/types';
import { BASE_NODE_DIMENSIONS } from '../../_lib/constants';

interface HandleNodeChangeOptions {
    nodes: WorkflowNode[];
    nodeWidth: number;
    preventNodeOverlap: boolean;
    selectedNodeId: string | null;
    connectingActionId: string | null;
    connectingFromNodeId: string | null;
    updateNodePosition: (id: string, position: Position) => void;
    removeNode: (id: string) => void;
    selectNode: (id: string, node: WorkflowNode) => void;
    clearSelection: () => void;
    cleanupActionsForNode: (id: string) => void;
    updateAction: (id: string, updates: { to_message_id: string }) => void;
    cancelConnecting: () => void;
}

const rectsOverlap = (pos1: Position, pos2: Position, w: number, padding = 20): boolean => {
    const h = BASE_NODE_DIMENSIONS.height;
    return pos1.x < pos2.x + w + padding && pos1.x + w + padding > pos2.x &&
        pos1.y < pos2.y + h + padding && pos1.y + h + padding > pos2.y;
};

const findFreePosition = (nodes: WorkflowNode[], targetId: string, desiredPos: Position, nodeWidth: number): Position => {
    const otherNodes = nodes.filter((n) => n.id !== targetId);
    let position = { ...desiredPos };
    const spacingX = nodeWidth + 50;
    const spacingY = BASE_NODE_DIMENSIONS.height + 50;
    const directions = [
        { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 },
        { x: 1, y: 1 }, { x: 1, y: -1 }, { x: -1, y: 1 }, { x: -1, y: -1 },
    ];

    for (let radius = 1; radius <= 10; radius++) {
        if (!otherNodes.some((n) => rectsOverlap(position, n.position, nodeWidth))) return position;
        for (const dir of directions) {
            const tryPos = { x: desiredPos.x + dir.x * spacingX * radius, y: desiredPos.y + dir.y * spacingY * radius };
            if (!otherNodes.some((n) => rectsOverlap(tryPos, n.position, nodeWidth))) return tryPos;
        }
    }

    return position;
};

export function handleNodeChanges(changes: NodeChange[], options: HandleNodeChangeOptions): void {
    const {
        nodes, nodeWidth, preventNodeOverlap, selectedNodeId,
        connectingActionId, connectingFromNodeId,
        updateNodePosition, removeNode, selectNode, clearSelection,
        cleanupActionsForNode, updateAction, cancelConnecting,
    } = options;

    for (const change of changes) {
        switch (change.type) {
            case 'position':
                if (change.position) {
                    if (change.dragging) {
                        updateNodePosition(change.id, change.position);
                    } else {
                        const finalPosition = preventNodeOverlap
                            ? findFreePosition(nodes, change.id, change.position, nodeWidth)
                            : change.position;
                        updateNodePosition(change.id, finalPosition);
                    }
                }
                break;

            case 'select':
                if (change.selected) {
                    if (connectingActionId && connectingFromNodeId && change.id !== connectingFromNodeId) {
                        updateAction(connectingActionId, { to_message_id: change.id });
                        cancelConnecting();
                    } else {
                        const node = nodes.find((n) => n.id === change.id);
                        if (node) selectNode(change.id, node);
                    }
                } else if (selectedNodeId === change.id) {
                    clearSelection();
                }
                break;

            case 'remove':
                cleanupActionsForNode(change.id);
                removeNode(change.id);
                clearSelection();
                break;
        }
    }
}
