/**
 * TriggerBadges Component
 * =======================
 * Displays trigger badges with overflow and truncation handling
 */

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import type { TriggerBadgesProps } from '../../_types/workflow-list.types';

const TRIGGER_TYPE_LABELS: Record<string, { label: string; color: string }> = {
    literal: { label: 'Exact', color: 'bg-blue-500/20 text-blue-600 dark:text-blue-400' },
    starts_with: { label: 'Starts', color: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' },
    ends_with: { label: 'Ends', color: 'bg-violet-500/20 text-violet-600 dark:text-violet-400' },
    contains: { label: 'Contains', color: 'bg-amber-500/20 text-amber-600 dark:text-amber-400' },
    event: { label: 'Event', color: 'bg-pink-500/20 text-pink-600 dark:text-pink-400' },
};

export function TriggerBadges({ triggers, maxVisible = 2 }: TriggerBadgesProps) {
    if (triggers.length === 0) {
        return (
            <span className="text-[10px] text-muted-foreground/50 dark:text-zinc-600 italic">
                No triggers
            </span>
        );
    }

    const visible = triggers.slice(0, maxVisible);
    const overflow = triggers.length - maxVisible;

    return (
        <TooltipProvider delayDuration={200}>
            <div className="flex items-center gap-1 overflow-hidden">
                {visible.map((trigger) => {
                    const config = TRIGGER_TYPE_LABELS[trigger.type] || {
                        label: trigger.type,
                        color: 'bg-muted text-muted-foreground',
                    };

                    return (
                        <Tooltip key={trigger.id}>
                            <TooltipTrigger asChild>
                                <Badge
                                    variant="secondary"
                                    className={cn(
                                        'text-[9px] px-1.5 py-0 h-4 font-normal cursor-default shrink-0',
                                        'border-0',
                                        config.color
                                    )}
                                >
                                    <span className="truncate max-w-[60px]">
                                        {trigger.pattern}
                                    </span>
                                </Badge>
                            </TooltipTrigger>
                            <TooltipContent side="top" className="text-xs">
                                <p className="font-medium">{config.label}</p>
                                <p className="font-mono text-muted-foreground">{trigger.pattern}</p>
                            </TooltipContent>
                        </Tooltip>
                    );
                })}

                {overflow > 0 && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Badge
                                variant="outline"
                                className="text-[9px] px-1.5 py-0 h-4 font-normal cursor-default shrink-0 border-dashed"
                            >
                                +{overflow}
                            </Badge>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="text-xs max-w-[180px]">
                            {triggers.slice(maxVisible).map((t) => (
                                <p key={t.id} className="truncate">
                                    {TRIGGER_TYPE_LABELS[t.type]?.label || t.type}: {t.pattern}
                                </p>
                            ))}
                        </TooltipContent>
                    </Tooltip>
                )}
            </div>
        </TooltipProvider>
    );
}
