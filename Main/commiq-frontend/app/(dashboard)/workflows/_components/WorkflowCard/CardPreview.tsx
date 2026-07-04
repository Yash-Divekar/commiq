/**
 * CardPreview Component
 * =====================
 * Preview image that scales to fit card width
 * Falls back to generated minimap-style visualization
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { getNodeColor } from '../../_constants/nodeColors';
import { CARD_COMPACT_CONFIG } from '../../_config';

interface CardPreviewProps {
    nodeCount: number;
    actionCount: number;
    previewImageUrl?: string;
    treeDepth?: number;
    className?: string;
}

const c = CARD_COMPACT_CONFIG;

interface PreviewNode {
    x: number;
    y: number;
    type: string;
}

// Build a simple horizontal tree for minimap
function buildMinimap(nodeCount: number, previewWidth: number): PreviewNode[] {
    const types = ['text', 'interactive', 'image', 'video', 'document', 'audio'];
    const count = Math.min(nodeCount, 15);
    const nodes: PreviewNode[] = [];

    if (count === 0) return nodes;

    const nodeW = 20;
    const nodeH = 12;
    const gapX = 24;
    const gapY = 16;
    const levels = Math.ceil(count / 3);
    const startX = c.previewPadding;
    let idx = 0;

    for (let lvl = 0; lvl < levels && idx < count; lvl++) {
        const nodesInLevel = lvl === 0 ? 1 : Math.min(3, count - idx);
        const levelHeight = nodesInLevel * (nodeH + gapY) - gapY;
        const startY = (c.previewHeight - levelHeight) / 2;

        for (let i = 0; i < nodesInLevel && idx < count; i++) {
            nodes.push({
                x: startX + lvl * (nodeW + gapX),
                y: startY + i * (nodeH + gapY),
                type: types[idx % types.length],
            });
            idx++;
        }
    }

    return nodes;
}

export function CardPreview({
    nodeCount,
    previewImageUrl,
    className
}: CardPreviewProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const timer = requestAnimationFrame(() => setIsLoaded(true));
        return () => cancelAnimationFrame(timer);
    }, []);

    const nodes = useMemo(() => buildMinimap(nodeCount, 300), [nodeCount]);

    // Empty state
    if (nodeCount === 0) {
        return (
            <div
                className={cn(
                    'flex items-center justify-center bg-muted/5 flex-1',
                    className
                )}
                style={{ minHeight: c.previewHeight }}
            >
                <span className="text-xs text-muted-foreground/40">No nodes</span>
            </div>
        );
    }

    // Loading skeleton
    if (!isLoaded) {
        return (
            <div
                className={cn('bg-muted/5 animate-pulse flex-1', className)}
                style={{ minHeight: c.previewHeight }}
            />
        );
    }

    // Actual preview image (scaled to fit width)
    if (previewImageUrl && !imageError) {
        return (
            <div
                className={cn('relative overflow-hidden bg-zinc-950/40 flex-1 p-0', className)}
                style={{ minHeight: c.previewHeight }}
            >
                <img
                    src={previewImageUrl}
                    alt="Workflow preview"
                    className="w-full h-full object-cover object-left"
                    onError={() => setImageError(true)}
                    loading="lazy"
                />
            </div>
        );
    }

    // Fallback: Generated minimap
    return (
        <div
            className={cn('relative overflow-hidden bg-zinc-950/40 flex-1', className)}
            style={{ minHeight: c.previewHeight }}
        >
            <svg viewBox={`0 0 300 ${c.previewHeight}`} className="w-full h-full" preserveAspectRatio="xMinYMid meet">
                {/* Connections */}
                {nodes.slice(0, -1).map((node, i) => {
                    const next = nodes[i + 1];
                    if (!next) return null;
                    return (
                        <line
                            key={`line-${i}`}
                            x1={node.x + 20}
                            y1={node.y + 6}
                            x2={next.x}
                            y2={next.y + 6}
                            stroke="currentColor"
                            strokeOpacity={0.15}
                            strokeWidth={1}
                        />
                    );
                })}

                {/* Nodes */}
                {nodes.map((node, i) => {
                    const color = getNodeColor(node.type);
                    return (
                        <rect
                            key={i}
                            x={node.x}
                            y={node.y}
                            width={20}
                            height={12}
                            rx={2}
                            fill={color.fill}
                            stroke={color.stroke}
                            strokeWidth={0.5}
                        />
                    );
                })}

                {/* Overflow indicator */}
                {nodeCount > 15 && (
                    <text x={290} y={c.previewHeight / 2 + 4} textAnchor="end" className="text-[9px] fill-muted-foreground/50">
                        +{nodeCount - 15}
                    </text>
                )}
            </svg>
        </div>
    );
}
