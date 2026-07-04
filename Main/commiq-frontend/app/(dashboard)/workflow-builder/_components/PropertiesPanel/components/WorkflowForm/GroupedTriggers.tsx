/**
 * Grouped Triggers Component
 * ==========================
 * Displays triggers grouped by type with colored sections.
 */

'use client';

import { memo, useMemo } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { WorkflowTrigger, TriggerType } from '../../../../_lib/types';
import { TRIGGER_TYPES, TRIGGER_TYPE_COLORS } from './workflowForm.constants';

// ============================================================================
// Props Interface
// ============================================================================

export interface GroupedTriggersProps {
    triggers: WorkflowTrigger[];
    onRemove: (index: number) => void;
}

// ============================================================================
// Component
// ============================================================================

function GroupedTriggersComponent({ triggers, onRemove }: GroupedTriggersProps) {
    // Group triggers by type
    const grouped = useMemo(() => {
        const groups: Record<string, { trigger: WorkflowTrigger; originalIndex: number }[]> = {};
        triggers.forEach((trigger, index) => {
            if (!groups[trigger.type]) {
                groups[trigger.type] = [];
            }
            groups[trigger.type].push({ trigger, originalIndex: index });
        });
        return groups;
    }, [triggers]);

    return (
        <div className="space-y-2">
            {Object.entries(grouped).map(([type, items]) => {
                const typeInfo = TRIGGER_TYPES.find((t) => t.value === type);
                const colors = TRIGGER_TYPE_COLORS[type as TriggerType];

                return (
                    <div
                        key={type}
                        className={cn(
                            'rounded-lg border p-2',
                            colors.bg,
                            colors.border
                        )}
                    >
                        {/* Group Header */}
                        <div className="flex items-center gap-2 mb-1.5">
                            <span className={cn('text-[10px] font-bold uppercase tracking-wider', colors.text)}>
                                {typeInfo?.label ?? type}
                            </span>
                            <span className="text-[10px] text-muted-foreground">
                                ({items.length})
                            </span>
                        </div>

                        {/* Chips */}
                        <div className="flex flex-wrap gap-1.5">
                            {items.map(({ trigger, originalIndex }) => (
                                <div
                                    key={originalIndex}
                                    className={cn(
                                        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs',
                                        colors.badge,
                                        'text-white'
                                    )}
                                >
                                    <span className="font-medium">{trigger.value}</span>
                                    <button
                                        onClick={() => onRemove(originalIndex)}
                                        className="p-0.5 rounded-full hover:bg-white/20 transition-colors"
                                        aria-label="Remove trigger"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export const GroupedTriggers = memo(GroupedTriggersComponent);
