/**
 * Action Button
 * =============
 * Individual action button with connection handle
 */

'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { WorkflowAction, InteractiveSubtype } from '../../../_lib/types';
import { SUBTYPE_COLORS, NODE_LAYOUT } from '../../../_lib/constants';
import { useSelectionStore } from '../../../_store/selectionStore';
import { SUBTYPE_ICONS } from './messageNode.constants';

interface ActionButtonProps {
    action: WorkflowAction;
    subtype?: InteractiveSubtype;
    nodeId: string;
}

function ActionButtonComponent({ action, subtype = 'reply', nodeId }: ActionButtonProps) {
    const colors = SUBTYPE_COLORS[subtype];
    const Icon = SUBTYPE_ICONS[subtype];
    const isConnected = !!action.to_message_id;
    const connectingActionId = useSelectionStore((s) => s.connectingActionId);
    const { startConnecting } = useSelectionStore();
    const isThisConnecting = connectingActionId === action.id;

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!isConnected) startConnecting(action.id, nodeId);
    };

    return (
        <div className="relative">
            <div
                onClick={handleClick}
                className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-150 border',
                    colors.bg,
                    isThisConnecting ? 'border-primary ring-2 ring-primary/30 cursor-crosshair'
                        : isConnected ? 'border-emerald-500/50 cursor-default'
                            : cn(colors.border, 'cursor-pointer hover:opacity-80')
                )}
                style={{ height: NODE_LAYOUT.actionHeight }}
                title={isConnected ? 'Already connected' : 'Click to start connecting'}
            >
                <Icon className={cn('w-3.5 h-3.5 shrink-0', colors.icon)} />
                <span className={cn('text-sm flex-1 truncate', colors.text)}>
                    {action.title || 'Untitled'}
                </span>
                {isThisConnecting ? (
                    <span className="text-xs text-primary animate-pulse">Click target node...</span>
                ) : (
                    <ChevronRight className={cn('w-3.5 h-3.5 shrink-0', colors.icon)} />
                )}
            </div>
            <Handle
                type="source"
                id={action.id}
                position={Position.Right}
                className={cn(
                    'w-2.5 h-2.5 right-[-5px]! top-1/2! -translate-y-1/2!',
                    isThisConnecting ? 'bg-primary! animate-pulse'
                        : isConnected ? 'bg-emerald-500! border border-background'
                            : 'bg-amber-500! border border-background',
                    'transition-transform hover:scale-125'
                )}
            />
        </div>
    );
}

export const ActionButton = memo(ActionButtonComponent);
