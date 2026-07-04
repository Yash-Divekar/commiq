/**
 * WhatsApp Workflow Builder - Custom Edge (Refactored)
 * ====================================================
 * Custom React Flow edge with configurable path style
 */

'use client';

import { memo, useMemo } from 'react';
import { BaseEdge, EdgeLabelRenderer, useReactFlow, type EdgeProps } from '@xyflow/react';
import { cn } from '@/lib/utils';
import { useCanvasSettingsStore } from '../../_store/canvasSettingsStore';
import { calculateEdgePath, getStrokeDashArray, levelToRadius, levelToCurvature } from './edgePathUtils';

export interface WorkflowEdgeData {
    [key: string]: unknown;
    label?: string;
    actionType?: string;
}

function WorkflowEdgeComponent({
    id, source, sourceX, sourceY, targetX, targetY,
    sourcePosition, targetPosition, data, selected,
}: EdgeProps) {
    const { setNodes } = useReactFlow();
    const edgeData = (data || {}) as WorkflowEdgeData;
    const { edgeLineStyle, edgeAnimated, edgePathType, edgeStrokeWidth, edgeBorderRadius } = useCanvasSettingsStore();

    const radiusPx = levelToRadius(edgeBorderRadius);
    const curvatureVal = levelToCurvature(edgeBorderRadius);

    const [edgePath, labelX, labelY] = useMemo(() => calculateEdgePath(
        { sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition },
        edgePathType, radiusPx, curvatureVal
    ), [edgePathType, sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition, radiusPx, curvatureVal]);

    const strokeDasharray = useMemo(() => getStrokeDashArray(edgeLineStyle), [edgeLineStyle]);
    const baseColor = selected ? '#10b981' : '#64748b';
    const glowColor = '#10b981';

    return (
        <>
            {selected && (
                <path d={edgePath} fill="none" stroke={glowColor} strokeWidth={edgeStrokeWidth + 8} strokeOpacity={0.2} className="transition-opacity" />
            )}

            <BaseEdge
                id={id}
                path={edgePath}
                style={{
                    stroke: baseColor,
                    strokeWidth: selected ? edgeStrokeWidth + 0.5 : edgeStrokeWidth,
                    strokeDasharray,
                    transition: 'stroke 0.2s, stroke-width 0.2s',
                }}
            />

            {edgeAnimated && (
                <circle r={3} fill={glowColor}>
                    <animateMotion dur="1.5s" repeatCount="indefinite" path={edgePath} />
                </circle>
            )}

            <path d={edgePath} fill="none" stroke="transparent" strokeWidth={20} style={{ cursor: 'pointer' }} />

            {edgeData?.label && (
                <EdgeLabelRenderer>
                    <div
                        onClick={(e) => { e.stopPropagation(); setNodes((nodes) => nodes.map((n) => ({ ...n, selected: n.id === source }))); }}
                        className={cn(
                            'absolute pointer-events-all nodrag nopan px-2 py-1 rounded-md text-xs font-medium',
                            'bg-card/95 backdrop-blur-sm border shadow-sm cursor-pointer',
                            'hover:scale-105 hover:ring-2 hover:ring-primary/20 transition-all',
                            selected ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600' : 'border-border text-muted-foreground hover:text-foreground'
                        )}
                        style={{ transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)` }}
                        title="Click to select source node"
                    >
                        {edgeData.label}
                    </div>
                </EdgeLabelRenderer>
            )}
        </>
    );
}

export const WorkflowEdge = memo(WorkflowEdgeComponent);
