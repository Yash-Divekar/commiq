/**
 * Actions Section
 * ===============
 * Actions section with expandable/collapsible behavior
 */

'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { cn } from '@/lib/utils';
import type { FlowNodeData, InteractiveSubtype } from '../../../_lib/types';
import { ActionButton } from './ActionButton';

interface ActionsSectionProps {
    data: FlowNodeData;
    nodeId: string;
    selected: boolean;
    interactiveNodeView: 'expanded' | 'compact' | 'minimal';
}

function ActionsSectionComponent({ data, nodeId, selected, interactiveNodeView }: ActionsSectionProps) {
    if (data.type !== 'interactive' || data.actions.length === 0) return null;

    const isExpanded = selected || interactiveNodeView === 'expanded';
    const isMinimal = !selected && interactiveNodeView === 'minimal';
    const visibleLimit = isExpanded ? data.actions.length : (isMinimal ? 0 : 3);
    const visibleActions = data.actions.slice(0, visibleLimit);
    const hiddenActions = data.actions.slice(visibleLimit);

    return (
        <div className="px-3 pb-3 space-y-2">
            {visibleActions.map((action) => (
                <ActionButton key={action.id} action={action} subtype={data.subtype} nodeId={nodeId} />
            ))}

            {hiddenActions.length > 0 && (
                <div className={cn(
                    'relative flex items-center justify-center rounded-lg group/summary',
                    isMinimal ? 'py-2 bg-muted/30 border border-dashed border-border' : 'py-1 mt-1'
                )}>
                    <span className={cn('text-xs text-muted-foreground font-medium', isMinimal ? '' : 'text-center')}>
                        {isMinimal ? `${data.actions.length} ${data.actions.length === 1 ? 'Action' : 'Actions'}` : `+${hiddenActions.length} more`}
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

export const ActionsSection = memo(ActionsSectionComponent);
