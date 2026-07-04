/**
 * Body Section Component
 * ======================
 * Reusable body text input section
 */

'use client';

import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { BodySectionProps } from './sectionTypes';

export function BodySection({
    value,
    onChange,
    onBlur,
    label = 'Body Text',
    placeholder = 'Enter message text...',
    maxLength = 4096,
}: BodySectionProps) {
    const charCount = value.length;
    const isOverLimit = charCount > maxLength;

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">{label} *</Label>
                <span className={`text-xs ${isOverLimit ? 'text-destructive' : 'text-muted-foreground'}`}>
                    {charCount}/{maxLength}
                </span>
            </div>
            <Textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                placeholder={placeholder}
                className={`min-h-[100px] resize-none ${isOverLimit ? 'border-destructive' : ''}`}
            />
        </div>
    );
}
