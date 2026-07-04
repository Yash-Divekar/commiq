/**
 * CardFooter Component
 * ====================
 * Footer with: "Triggers" label, badges (max 5), Delete button
 */

'use client';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { CARD_COMPACT_CONFIG } from '../../_config';
import type { WorkflowTrigger } from '../../_types/workflow-list.types';

interface CardFooterProps {
    triggers: WorkflowTrigger[];
    onDelete: () => void;
}

const c = CARD_COMPACT_CONFIG;

const TRIGGER_COLORS: Record<string, string> = {
    literal: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    starts_with: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    ends_with: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    contains: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    regex: 'bg-red-500/10 text-red-400 border-red-500/20',
    default: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
};

function getTriggerColor(type: string): string {
    return TRIGGER_COLORS[type.toLowerCase()] || TRIGGER_COLORS.default;
}

export function CardFooter({ triggers, onDelete }: CardFooterProps) {
    const visibleTriggers = triggers.slice(0, c.triggerBadgeMax);
    const remaining = triggers.length - c.triggerBadgeMax;

    return (
        <div
            className="flex items-center gap-2 border-t border-border/30 dark:border-zinc-800/50"
            style={{ padding: `${c.footerPaddingY}px ${c.footerPaddingX}px` }}
        >
            {/* Triggers Section */}
            <div className="flex-1 flex items-center gap-2 min-w-0 overflow-hidden">
                <span
                    className="text-muted-foreground shrink-0 font-medium"
                    style={{ fontSize: `${c.badgeFontSize}px` }}
                >
                    Triggers:
                </span>

                <div className="flex items-center gap-1 flex-wrap overflow-hidden" style={{ maxHeight: '28px' }}>
                    {visibleTriggers.map((trigger) => (
                        <span
                            key={trigger.id}
                            className={cn(
                                'inline-flex items-center rounded border truncate',
                                getTriggerColor(trigger.type)
                            )}
                            style={{
                                fontSize: `${c.badgeFontSize}px`,
                                padding: `${c.badgePaddingY}px ${c.badgePaddingX}px`,
                                maxWidth: '100px',
                            }}
                            title={`${trigger.type}: ${trigger.pattern}`}
                        >
                            {trigger.pattern}
                        </span>
                    ))}

                    {remaining > 0 && (
                        <span
                            className="text-muted-foreground shrink-0"
                            style={{ fontSize: `${c.badgeFontSize}px` }}
                        >
                            +{remaining}
                        </span>
                    )}
                </div>
            </div>

            {/* Delete Button */}
            <Button
                variant="ghost"
                size="sm"
                onClick={onDelete}
                className="h-7 w-7 p-0 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 shrink-0"
            >
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>
    );
}
