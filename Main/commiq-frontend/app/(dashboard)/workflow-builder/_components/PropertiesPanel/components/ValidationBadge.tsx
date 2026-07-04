/**
 * WhatsApp Workflow Builder - Validation Badge
 * =============================================
 * Status indicator badge with tooltip.
 */

'use client';

import { CheckCircle2, AlertCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { NodeStatus } from '../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

interface ValidationBadgeProps {
    status: NodeStatus;
    errorCount?: number;
}

// ============================================================================
// Status Configuration
// ============================================================================

const STATUS_CONFIG: Record<
    NodeStatus,
    {
        icon: typeof CheckCircle2;
        label: string;
        className: string;
    }
> = {
    valid: {
        icon: CheckCircle2,
        label: 'Valid',
        className: 'text-emerald-600 dark:text-emerald-400',
    },
    invalid: {
        icon: AlertCircle,
        label: 'Invalid',
        className: 'text-destructive',
    },
    isolated: {
        icon: AlertTriangle,
        label: 'Isolated',
        className: 'text-amber-600 dark:text-amber-400',
    },
    validating: {
        icon: Loader2,
        label: 'Validating',
        className: 'text-muted-foreground animate-spin',
    },
};

// ============================================================================
// Component
// ============================================================================

export function ValidationBadge({ status, errorCount = 0 }: ValidationBadgeProps) {
    const config = STATUS_CONFIG[status];
    const Icon = config.icon;

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <div
                    className={cn(
                        'flex items-center gap-1 px-2 py-1 rounded-md',
                        'bg-muted/50 border border-transparent',
                        status === 'invalid' && 'bg-destructive/10 border-destructive/20',
                        status === 'isolated' && 'bg-amber-500/10 border-amber-500/20'
                    )}
                >
                    <Icon className={cn('w-3.5 h-3.5', config.className)} />
                    {status === 'invalid' && errorCount > 0 && (
                        <span className="text-xs font-medium text-destructive">
                            {errorCount}
                        </span>
                    )}
                </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
                <p>
                    {config.label}
                    {status === 'invalid' && errorCount > 0 && ` (${errorCount} error${errorCount > 1 ? 's' : ''})`}
                    {status === 'isolated' && ' - Not connected to workflow'}
                </p>
            </TooltipContent>
        </Tooltip>
    );
}
