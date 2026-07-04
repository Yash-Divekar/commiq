/**
 * Message Node Actions Component
 * ==============================
 * Actions section with expandable/collapsible view
 */

'use client';

import { cn } from '@/lib/utils';
import { Handle, Position } from '@xyflow/react';
import { AlertCircle } from 'lucide-react';
import type { FlowNodeData } from '../../../_lib/types';
import { useCanvasSettingsStore } from '../../../_store/canvasSettingsStore';
import { ActionButton } from './ActionButton';

interface MessageNodeActionsProps {
    data: FlowNodeData;
    nodeId: string;
    selected: boolean;
}

export function MessageNodeActions({ data, nodeId, selected }: MessageNodeActionsProps) {
    const { interactiveNodeView } = useCanvasSettingsStore();

    // Non-interactive nodes show terminal indicator
    if (data.type !== 'interactive') {
        return (
            <div className="px-3 pb-3">
                <div className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg',
                    'bg-muted/50 border border-dashed border-muted-foreground/20'
                )}>
                    <AlertCircle className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Terminal Message</span>
                </div>
            </div>
        );
    }

    // No actions
    if (data.actions.length === 0) return null;

    // Calculate view state
    const isExpanded = selected || interactiveNodeView === 'expanded';
    const isMinimal = !selected && interactiveNodeView === 'minimal';
    const visibleLimit = isExpanded ? data.actions.length : (isMinimal ? 0 : 3);
    const visibleActions = data.actions.slice(0, visibleLimit);
    const hiddenActions = data.actions.slice(visibleLimit);

    return (
        <div className="px-3 pb-3 space-y-2">
            {/* Visible Actions */}
            {visibleActions.map((action) => (
                <ActionButton
                    key={action.id}
                    action={action}
                    subtype={data.subtype || 'reply'}
                    nodeId={nodeId}
                />
            ))}

            {/* Hidden Actions Summary */}
            {hiddenActions.length > 0 && (
                <div className={cn(
                    'relative flex items-center justify-center rounded-lg',
                    isMinimal
                        ? 'py-2 bg-muted/30 border border-dashed border-border'
                        : 'py-1 mt-1'
                )}>
                    <span className="text-xs text-muted-foreground font-medium">
                        {isMinimal
                            ? `${data.actions.length} ${data.actions.length === 1 ? 'Action' : 'Actions'}`
                            : `+${hiddenActions.length} more`}
                    </span>
                    <div className={cn(
                        'absolute right-[-5px] top-1/2 -translate-y-1/2',
                        'w-2.5 h-2.5 rounded-full bg-emerald-500/50',
                        'transition-transform hover:scale-125 z-50',
                        isMinimal && 'bg-emerald-500'
                    )}>
                        {hiddenActions.map((action) => (
                            <Handle
                                key={action.id}
                                type="source"
                                id={action.id}
                                position={Position.Right}
                                className="w-full h-full opacity-0 bg-transparent! border-0 absolute inset-0 pointer-events-none"
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
