/**
 * WhatsApp Workflow Builder - Footer Section
 * ==========================================
 * Simple footer input for message nodes.
 */

'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// ============================================================================
// Props Interface
// ============================================================================

interface FooterSectionProps {
    value: string;
    disabled?: boolean;
    maxLength?: number;
    onChange: (value: string) => void;
    onBlur: () => void;
}

// ============================================================================
// Component
// ============================================================================

function FooterSectionComponent({
    value,
    disabled = false,
    maxLength = 60,
    onChange,
    onBlur,
}: FooterSectionProps) {
    return (
        <div className="space-y-2">
            {/* Section Header */}
            <div className="flex items-center justify-between">
                <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Footer
                </Label>
                <span className={cn(
                    'text-xs',
                    value.length > maxLength - 10 ? 'text-amber-500' : 'text-muted-foreground'
                )}>
                    {value.length}/{maxLength}
                </span>
            </div>

            {/* Footer Input */}
            <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                placeholder="Optional footer text..."
                disabled={disabled}
                maxLength={maxLength}
                className="h-9"
            />
        </div>
    );
}

export const FooterSection = memo(FooterSectionComponent);
