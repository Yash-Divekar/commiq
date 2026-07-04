/**
 * Stat Card Component
 * ===================
 * Individual statistic card for workflow stats display.
 */

'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

// ============================================================================
// Props Interface
// ============================================================================

export interface StatCardProps {
    icon: LucideIcon;
    label: string;
    value: number;
    color: string;
}

// ============================================================================
// Component
// ============================================================================

function StatCardComponent({ icon: Icon, label, value, color }: StatCardProps) {
    return (
        <div className="flex items-center gap-3 p-2.5 rounded-lg border border-border bg-card">
            <Icon className={cn('w-4 h-4', color)} />
            <div className="flex gap-2 items-center">
                <p className={cn('text-lg font-semibold', color)}>{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
            </div>
        </div>
    );
}

export const StatCard = memo(StatCardComponent);
