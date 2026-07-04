/**
 * CardHeader Component
 * ====================
 * Header with: Name (Language) | Edit | Activate/Deactivate
 * Description below name
 */

'use client';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Pencil, Loader2 } from 'lucide-react';
import { CARD_COMPACT_CONFIG } from '../../_config';
import type { WorkflowStatus } from '../../_types/workflow-list.types';

interface CardHeaderProps {
    name: string;
    language: string;
    description?: string | null;
    status: WorkflowStatus;
    onEdit: () => void;
    onToggleActive: () => void;
    isToggling?: boolean;
}

const STATUS_CONFIG: Record<WorkflowStatus, { label: string; variant: 'default' | 'outline'; className: string }> = {
    PUBLISHED: {
        label: 'Deactivate',
        variant: 'outline',
        className: 'text-amber-500 border-amber-500/30 hover:bg-amber-500/10',
    },
    DRAFT: {
        label: 'Activate',
        variant: 'default',
        className: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    },
    ARCHIVED: {
        label: 'Restore',
        variant: 'outline',
        className: 'text-zinc-400 border-zinc-500/30 hover:bg-zinc-500/10',
    },
};

const c = CARD_COMPACT_CONFIG;

export function CardHeader({
    name,
    language,
    description,
    status,
    onEdit,
    onToggleActive,
    isToggling,
}: CardHeaderProps) {
    const statusCfg = STATUS_CONFIG[status];
    const isActive = status === 'PUBLISHED';

    return (
        <div
            className="flex flex-col gap-1 border-b border-border/30 dark:border-zinc-800/50 p-4 align-bottom"
        >
            {/* Row 1: Name + Language + Buttons */}
            <div className="flex items-center gap-2">
                <h3
                    className="font-semibold text-foreground truncate flex-1"
                    style={{ fontSize: `${c.titleFontSize}px` }}
                    title={name}
                >
                    {name}
                </h3>

                <Badge variant="secondary" className="text-[10px] px-1.5 py-0.5 h-5 shrink-0 uppercase">
                    {language}
                </Badge>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={onEdit}
                    style={{ height: c.buttonHeight }}
                    className="px-2.5 text-xs gap-1.5"
                >
                    <Pencil className="h-3 w-3" />
                    Edit
                </Button>

                <Button
                    variant={statusCfg.variant}
                    size="sm"
                    onClick={onToggleActive}
                    disabled={isToggling}
                    style={{ height: c.buttonHeight }}
                    className={cn('px-2.5 text-xs', statusCfg.className)}
                >
                    {isToggling ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : statusCfg.label}
                </Button>
            </div>

            {/* Row 2: Description */}
            {description && (
                <p
                    className="text-muted-foreground truncate"
                    style={{ fontSize: `${c.descFontSize}px` }}
                    title={description}
                >
                    {description}
                </p>
            )}

            {/* Status indicator for active workflows */}
            {isActive && (
                <Badge className="w-fit text-[9px] px-1.5 py-0 h-4 bg-emerald-500/10 text-emerald-500 border-0">
                    Active
                </Badge>
            )}
        </div>
    );
}
