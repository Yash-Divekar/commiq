/**
 * Edge Path Utils
 * ===============
 * Path calculation utilities for workflow edges
 */

import { getBezierPath, getSmoothStepPath, getStraightPath } from '@xyflow/react';
import type { EdgePathType } from '../../_store/canvasSettingsStore';

interface PathParams {
    sourceX: number;
    sourceY: number;
    sourcePosition: string;
    targetX: number;
    targetY: number;
    targetPosition: string;
}

/**
 * Calculate edge path based on path type
 */
export function calculateEdgePath(
    params: PathParams,
    pathType: EdgePathType,
    radiusPx: number,
    curvatureVal: number
): [string, number, number] {
    const { sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition } = params;

    switch (pathType) {
        case 'bezier':
            return getBezierPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition, curvature: curvatureVal } as any);
        case 'step':
            return getSmoothStepPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition, borderRadius: radiusPx } as any);
        case 'straight':
            return getStraightPath({ sourceX, sourceY, targetX, targetY });
        case 'smoothstep':
        default:
            return getSmoothStepPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition, borderRadius: radiusPx } as any);
    }
}

/**
 * Get stroke dash array for line style
 */
export function getStrokeDashArray(lineStyle: 'solid' | 'dashed' | 'dotted'): string {
    switch (lineStyle) {
        case 'dashed': return '8 4';
        case 'dotted': return '2 4';
        default: return 'none';
    }
}

/**
 * Convert border radius level (0-10) to pixels
 */
export function levelToRadius(level: number): number {
    return Math.max(0, level * 4); // 0px - 40px
}

/**
 * Convert border radius level (0-10) to curvature value
 */
export function levelToCurvature(level: number): number {
    return Math.max(0, level * 0.15); // 0.0 - 1.5
}
