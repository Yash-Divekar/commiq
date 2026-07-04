/**
 * Media Mode Toggle Component
 * ===========================
 * Toggle switch between URL and Upload mode.
 */

'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';

// ============================================================================
// Props Interface
// ============================================================================

export interface MediaModeToggleProps {
    mode: 'link' | 'upload';
    disabled?: boolean;
    onChange: (mode: 'link' | 'upload') => void;
}

// ============================================================================
// Component
// ============================================================================

function MediaModeToggleComponent({
    mode,
    disabled = false,
    onChange,
}: MediaModeToggleProps) {
    return (
        <div className="flex items-center gap-1.5">
            <span className={cn(
                'text-xs transition-colors',
                mode === 'link' ? 'text-foreground' : 'text-muted-foreground'
            )}>
                URL
            </span>
            <Switch
                checked={mode === 'upload'}
                onCheckedChange={(checked) => onChange(checked ? 'upload' : 'link')}
                disabled={disabled}
                className="h-4 w-7 data-[state=checked]:bg-primary"
            />
            <span className={cn(
                'text-xs transition-colors',
                mode === 'upload' ? 'text-foreground' : 'text-muted-foreground'
            )}>
                Upload
            </span>
        </div>
    );
}

export const MediaModeToggle = memo(MediaModeToggleComponent);
