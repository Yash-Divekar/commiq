/**
 * Message Node Header
 * ===================
 * Header section with type icon, label, and duplicate button
 */

'use client';

import { memo } from 'react';
import { AlertCircle, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FlowNodeData } from '../../../_lib/types';
import { NODE_COLORS, SUBTYPE_COLORS, NODE_LAYOUT } from '../../../_lib/constants';
import { MESSAGE_TYPE_ICONS } from '../../../_lib/messageTypeConstants';
import { useNodeStore } from '../../../_store/nodeStore';
import { SUBTYPE_ICONS } from './messageNode.constants';

interface MessageNodeHeaderProps {
    data: FlowNodeData;
    id: string;
    hasErrors: boolean;
}

function MessageNodeHeaderComponent({ data, id, hasErrors }: MessageNodeHeaderProps) {
    const colors = NODE_COLORS[data.type];
    const Icon = MESSAGE_TYPE_ICONS[data.type];

    const subtypeInfo = data.type === 'interactive' && data.subtype ? {
        icon: SUBTYPE_ICONS[data.subtype],
        colors: SUBTYPE_COLORS[data.subtype],
        label: data.subtype.charAt(0).toUpperCase() + data.subtype.slice(1),
    } : null;

    const handleDuplicate = (e: React.MouseEvent) => {
        e.stopPropagation();
        useNodeStore.getState().duplicateNode(id);
    };

    return (
        <div
            className={cn(
                'flex items-center gap-3 px-4 py-3 border-b',
                'bg-gradient-to-r from-muted/50 to-transparent',
                'dark:from-muted/30'
            )}
            style={{ height: NODE_LAYOUT.headerHeight }}
        >
            <div className={cn('p-2 rounded-lg', colors.iconBg)}>
                <Icon className={cn('w-4 h-4', colors.icon)} />
            </div>

            <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wide text-foreground">
                    {data.type}
                </span>
                {subtypeInfo && (
                    <span className={cn(
                        'ml-2 px-1.5 py-0.5 rounded text-[10px] font-medium uppercase',
                        subtypeInfo.colors.bg, subtypeInfo.colors.text
                    )}>
                        {subtypeInfo.label}
                    </span>
                )}
            </div>

            <button
                onClick={handleDuplicate}
                className={cn(
                    'p-1.5 rounded-md opacity-0 group-hover:opacity-100',
                    'bg-muted/50 hover:bg-muted border border-border',
                    'transition-all duration-200',
                    'text-muted-foreground hover:text-foreground'
                )}
                title="Duplicate (Ctrl+D)"
            >
                <Copy className="w-3.5 h-3.5" />
            </button>

            {hasErrors && (
                <div className="flex items-center gap-1 text-destructive">
                    <AlertCircle className="w-4 h-4" />
                </div>
            )}
        </div>
    );
}

export const MessageNodeHeader = memo(MessageNodeHeaderComponent);
