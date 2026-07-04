/**
 * WorkflowGrid Component
 * ======================
 * Flex row layout where cards grow to fill available width
 */

'use client';

import { cn } from '@/lib/utils';
import { GRID_CONFIG } from '../_config';

interface WorkflowGridProps {
    children: React.ReactNode;
    className?: string;
}

const g = GRID_CONFIG;

export function WorkflowGrid({ children, className }: WorkflowGridProps) {
    return (
        <div
            className={cn(
                'flex flex-wrap items-stretch',
                className
            )}
            style={{
                gap: `${g.rowGap}px ${g.gap}px`,
            }}
        >
            {children}
        </div>
    );
}
