/**
 * WhatsApp Workflow Builder - Trigger Node
 * =========================================
 * Custom React Flow node for workflow triggers.
 * Half-pill design with badge inside container.
 */

'use client';

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Tag, Search, Type, Hash, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TriggerNodeData, TriggerType } from '../../_lib/types';

// ============================================================================
// Trigger Type Config with Colors
// ============================================================================

const TRIGGER_CONFIG: Record<TriggerType, {
    icon: typeof Tag;
    label: string;
    badgeBg: string;
    badgeText: string;
}> = {
    literal: {
        icon: Hash,
        label: 'Exact',
        badgeBg: 'bg-violet-500',
        badgeText: 'text-white',
    },
    starts_with: {
        icon: Type,
        label: 'Starts',
        badgeBg: 'bg-emerald-500',
        badgeText: 'text-white',
    },
    ends_with: {
        icon: Type,
        label: 'Ends',
        badgeBg: 'bg-amber-500',
        badgeText: 'text-white',
    },
    contains: {
        icon: Search,
        label: 'Contains',
        badgeBg: 'bg-blue-500',
        badgeText: 'text-white',
    },
    event: {
        icon: MessageCircle,
        label: 'Event',
        badgeBg: 'bg-pink-500',
        badgeText: 'text-white',
    },
};

// ============================================================================
// Trigger Node Component
// ============================================================================

interface TriggerNodeProps {
    data: TriggerNodeData;
    selected?: boolean;
}

function TriggerNodeComponent({ data, selected }: TriggerNodeProps) {
    const config = TRIGGER_CONFIG[data.trigger.type];
    const Icon = config.icon;

    return (
        <div
            className={cn(
                'relative group transition-all duration-200',
                // Half pill: fully rounded left, flat right
                'rounded-l-full rounded-r-none',
                // Background same as message node (card)
                'bg-card dark:bg-card/90',
                // Violet border
                'border-2 border-violet-500',
                // Shadow
                'shadow-md',
                // Selection state
                selected && 'ring-2 ring-violet-400 ring-offset-2 ring-offset-background',
                // Hover
                'hover:shadow-lg hover:border-violet-400'
            )}
            style={{
                width: 140,
                minHeight: 56,
            }}
        >
            {/* Content Container */}
            <div className="flex flex-col items-center justify-center px-4 py-2 gap-1">
                {/* Type Badge - Inside container */}
                <div className={cn(
                    'flex items-center gap-1 px-2 py-0.5 rounded-full',
                    config.badgeBg,
                    config.badgeText
                )}>
                    <Icon className="w-3 h-3" />
                    <span className="text-[10px] font-bold uppercase tracking-wide">
                        {config.label}
                    </span>
                </div>

                {/* Value - White text */}
                <p
                    className="text-sm font-semibold text-foreground text-center truncate w-full"
                    title={data.trigger.value}
                >
                    {data.trigger.value || '—'}
                </p>
            </div>

            {/* Source Handle - Flat right side */}
            <Handle
                type="source"
                position={Position.Right}
                id="trigger-source"
                className={cn(
                    'w-3 h-3 bg-violet-500! border-2! border-background!',
                    'transition-transform group-hover:scale-110'
                )}
                style={{ right: -6 }}
            />
        </div>
    );
}

// ============================================================================
// Export with memo for performance
// ============================================================================

export const TriggerNode = memo(TriggerNodeComponent);
