/**
 * Workflow Link Node
 * ==================
 * A distinct node type for linking to other workflows.
 * Visual design: Teal color scheme, chain/link icon, rounded card with gradient border.
 * 
 * Used in menu workflows to create modular, reusable conversation flows.
 */

'use client';

import { memo, useState, useEffect } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Link2, ChevronRight, Loader2, Workflow } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCanvasSettingsStore } from '../../_store/canvasSettingsStore';

// ============================================================================
// Types
// ============================================================================

export interface WorkflowLinkNodeData {
    /** ID of the linked workflow */
    linkedWorkflowId: string;
    /** Name of the linked workflow (for display) */
    linkedWorkflowName?: string;
    /** Mode of the linked workflow */
    linkedWorkflowMode?: 'stateless' | 'stateful';
    /** Custom label for this link */
    label?: string;
    /** Node validation status */
    status?: 'valid' | 'invalid' | 'empty';
}

// ============================================================================
// Constants
// ============================================================================

const STATUS_STYLES = {
    valid: {
        ring: 'ring-1 ring-teal-500/30',
        shadow: 'shadow-teal-500/10',
        icon: 'text-teal-500',
    },
    invalid: {
        ring: 'ring-1 ring-destructive/30',
        shadow: 'shadow-destructive/10',
        icon: 'text-destructive',
    },
    empty: {
        ring: 'ring-1 ring-muted-foreground/20',
        shadow: '',
        icon: 'text-muted-foreground',
    },
};

const MODE_BADGES = {
    stateless: {
        label: 'Stateless',
        className: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    stateful: {
        label: 'Stateful',
        className: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    },
};

// ============================================================================
// Component
// ============================================================================

function WorkflowLinkNodeComponent({ data: rawData, selected, id }: NodeProps) {
    const data = (rawData as unknown) as WorkflowLinkNodeData;
    const { nodeWidth } = useCanvasSettingsStore();

    const status = data.status || (data.linkedWorkflowId ? 'valid' : 'empty');
    const styles = STATUS_STYLES[status];
    const hasWorkflow = !!data.linkedWorkflowId;
    const mode = data.linkedWorkflowMode;

    return (
        <div
            className={cn(
                'relative group overflow-hidden transition-all duration-200',
                // Base styling - distinct from message nodes
                'bg-linear-to-br from-teal-50/50 to-cyan-50/50',
                'dark:from-teal-950/30 dark:to-cyan-950/30',
                'border-2 border-teal-500/30 dark:border-teal-400/20',
                'rounded-xl',
                // Shadow and status
                'shadow-md',
                styles.shadow,
                // Selection state
                selected && 'ring-2 ring-teal-500 ring-offset-2 ring-offset-background',
                !selected && styles.ring,
                // Hover effect
                'hover:border-teal-500/50 hover:shadow-lg'
            )}
            style={{ width: Math.max(nodeWidth - 40, 180) }}
        >
            {/* Target Handle */}
            <Handle
                type="target"
                position={Position.Left}
                className={cn(
                    'w-3 h-3 bg-teal-500! border-2 border-background',
                    'transition-transform group-hover:scale-110'
                )}
            />

            {/* Header with icon */}
            <div className={cn(
                'flex items-center gap-2 px-3 py-2',
                'border-b border-teal-500/10 dark:border-teal-400/10',
                'bg-teal-500/5 dark:bg-teal-500/10'
            )}>
                <div className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center',
                    'bg-teal-500/10 dark:bg-teal-400/20'
                )}>
                    <Link2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-teal-700 dark:text-teal-300 uppercase tracking-wide">
                        Workflow Link
                    </p>
                </div>
                {mode && (
                    <span className={cn(
                        'px-1.5 py-0.5 rounded text-[10px] font-medium',
                        MODE_BADGES[mode].className
                    )}>
                        {MODE_BADGES[mode].label}
                    </span>
                )}
            </div>

            {/* Body - Workflow name or placeholder */}
            <div className="px-3 py-3">
                {hasWorkflow ? (
                    <div className="flex items-center gap-2">
                        <Workflow className="w-4 h-4 text-teal-500 shrink-0" />
                        <p className={cn(
                            'text-sm font-medium text-foreground truncate flex-1',
                            'group-hover:text-teal-600 dark:group-hover:text-teal-400',
                            'transition-colors'
                        )}>
                            {data.linkedWorkflowName || data.label || 'Linked Workflow'}
                        </p>
                        <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <div className={cn(
                            'w-8 h-8 rounded-lg border-2 border-dashed',
                            'border-muted-foreground/30 flex items-center justify-center'
                        )}>
                            <Link2 className="w-4 h-4 text-muted-foreground/50" />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-muted-foreground">
                                Select workflow...
                            </p>
                            <p className="text-xs text-muted-foreground/70">
                                Click to configure
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Custom label if different from workflow name */}
            {data.label && data.linkedWorkflowName && data.label !== data.linkedWorkflowName && (
                <div className="px-3 pb-2">
                    <p className="text-xs text-muted-foreground italic truncate">
                        "{data.label}"
                    </p>
                </div>
            )}

            {/* Source Handle */}
            <Handle
                type="source"
                position={Position.Right}
                className={cn(
                    'w-3 h-3 bg-teal-500! border-2 border-background',
                    'transition-transform group-hover:scale-110'
                )}
            />

            {/* Selection pulse effect */}
            {selected && (
                <div className="absolute inset-0 pointer-events-none rounded-xl ring-2 ring-teal-500/20 animate-pulse" />
            )}
        </div>
    );
}

// ============================================================================
// Export with memo for performance
// ============================================================================

export const WorkflowLinkNode = memo(WorkflowLinkNodeComponent);
