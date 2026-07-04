/**
 * WhatsApp Workflow Builder - Workflow Canvas (Refactored)
 * ========================================================
 * Main React Flow canvas component
 */

'use client';

import { useMemo } from 'react';
import {
    ReactFlow, Background, Controls, MiniMap, Panel,
    BackgroundVariant, ConnectionLineType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { cn } from '@/lib/utils';
import { useWorkflow } from '../../_hooks/useWorkflow';
import { useShowMinimap, useShowGrid, useSnapToGrid, useCanvasSettingsStore } from '../../_store';
import { ZoomControls } from './ZoomControls';
import { ConnectionErrorToast } from './ConnectionErrorToast';
import { EmptyState } from './EmptyState';
import { nodeTypes, edgeTypes, defaultEdgeOptions, getNodeColor } from './canvasConfig';

export function WorkflowCanvas() {
    const { nodes, edges, onNodesChange, onEdgesChange, onConnect, onPaneClick } = useWorkflow();
    const showMinimap = useShowMinimap();
    const showGrid = useShowGrid();
    const snapToGrid = useSnapToGrid();
    const { gridSize } = useCanvasSettingsStore();

    const connectionLineStyle = useMemo(() => ({
        stroke: 'hsl(var(--primary))',
        strokeWidth: 2,
        strokeDasharray: '5 5',
    }), []);

    return (
        <div className="relative w-full h-full">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes as any}
                edgeTypes={edgeTypes as any}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onPaneClick={onPaneClick}
                defaultEdgeOptions={defaultEdgeOptions}
                connectionLineType={ConnectionLineType.SmoothStep}
                connectionLineStyle={connectionLineStyle}
                fitView
                fitViewOptions={{ padding: 0.2, maxZoom: 1.5 }}
                snapToGrid={snapToGrid}
                snapGrid={[gridSize, gridSize]}
                minZoom={0.2}
                maxZoom={3}
                proOptions={{ hideAttribution: true }}
                className={cn('bg-background', 'transition-colors duration-200')}
            >
                {showGrid && (
                    <Background variant={BackgroundVariant.Dots} gap={gridSize} size={1.5} color="rgba(150, 150, 150, 0.3)" />
                )}

                <Controls showZoom={false} showFitView={false} showInteractive={false} className="hidden" />

                {showMinimap && (
                    <MiniMap
                        nodeColor={getNodeColor}
                        maskColor="hsl(var(--background) / 0.85)"
                        className={cn('!absolute !bottom-4 !right-4', '!bg-card !border !border-border !rounded-md', '!shadow-xl overflow-hidden')}
                        pannable zoomable
                        style={{ width: 160, height: 100 }}
                    />
                )}

                <Panel position="bottom-left" className="!m-4"><ZoomControls /></Panel>
                <Panel position="top-center" className="!m-4"><ConnectionErrorToast /></Panel>

                {nodes.length === 0 && (
                    <Panel position="top-left" className="!absolute !inset-0 !m-0 flex items-center justify-center pointer-events-none">
                        <EmptyState />
                    </Panel>
                )}
            </ReactFlow>
        </div>
    );
}
