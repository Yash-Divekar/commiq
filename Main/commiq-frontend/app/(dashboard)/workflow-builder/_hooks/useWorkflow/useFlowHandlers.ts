/**
 * Flow Handlers
 * =============
 * Event handlers for React Flow interactions
 */

import { useCallback } from 'react';
import type { NodeChange, EdgeChange, Connection, OnNodesChange, OnEdgesChange, OnConnect } from '@xyflow/react';
import type { Position } from '../../_lib/types';

interface FlowHandlersOptions {
    onNodePositionChange?: (nodeId: string, position: Position) => void;
    onNodeRemove?: (nodeId: string) => void;
    onConnect?: (sourceNodeId: string, targetNodeId: string, sourceHandle: string) => void;
}

export function useFlowHandlers(options: FlowHandlersOptions) {
    const { onNodePositionChange, onNodeRemove, onConnect } = options;

    /**
     * Handle node changes (position, selection, removal)
     */
    const handleNodesChange: OnNodesChange = useCallback(
        (changes: NodeChange[]) => {
            for (const change of changes) {
                if (change.type === 'position' && change.dragging === false && change.position) {
                    onNodePositionChange?.(change.id, change.position);
                }
                if (change.type === 'remove') {
                    onNodeRemove?.(change.id);
                }
            }
        },
        [onNodePositionChange, onNodeRemove]
    );

    /**
     * Handle edge changes
     */
    const handleEdgesChange: OnEdgesChange = useCallback(
        (changes: EdgeChange[]) => {
            // Handle edge removal if needed
        },
        []
    );

    /**
     * Handle new connections
     */
    const handleConnect: OnConnect = useCallback(
        (connection: Connection) => {
            if (connection.source && connection.target && connection.sourceHandle) {
                onConnect?.(connection.source, connection.target, connection.sourceHandle);
            }
        },
        [onConnect]
    );

    return {
        handleNodesChange,
        handleEdgesChange,
        handleConnect,
    };
}
