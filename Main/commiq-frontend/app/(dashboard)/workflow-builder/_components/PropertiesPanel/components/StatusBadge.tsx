/**
 * Status Badge Component
 * ======================
 * Badge displaying node validation status.
 */

'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import type { NodeStatus } from '../../../_lib/types';
import { STATUS_CONFIG } from './nodePropertiesHeader.constants';

// ============================================================================
// Props Interface
// ============================================================================

export interface StatusBadgeProps {
    status: NodeStatus;
    isClickable?: boolean;
}

// ============================================================================
// Component
// ============================================================================

function StatusBadgeComponent({ status, isClickable = false }: StatusBadgeProps) {
    const config = STATUS_CONFIG[status];
    const Icon = config.icon;

    return (
        <Badge
            variant={config.variant}
            className={cn(
                'gap-1 shrink-0',
                status === 'validating' && 'animate-pulse',
                isClickable && 'cursor-pointer hover:opacity-80 transition-opacity',
                config.className
            )}
        >
            <Icon className={cn(
                'w-3 h-3',
                status === 'validating' && 'animate-spin'
            )} />
            {config.label}
        </Badge>
    );
}

export const StatusBadge = memo(StatusBadgeComponent);
