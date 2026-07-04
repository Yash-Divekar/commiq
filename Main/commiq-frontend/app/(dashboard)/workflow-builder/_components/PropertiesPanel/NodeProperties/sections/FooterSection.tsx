/**
 * Footer Section Component
 * ========================
 * Footer text input with 60 char limit
 */

'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface FooterSectionProps {
    value: string;
    onChange: (value: string) => void;
    onBlur: () => void;
}

export function FooterSection({ value, onChange, onBlur }: FooterSectionProps) {
    const charCount = value.length;
    const isOverLimit = charCount > 60;

    return (
        <div className="space-y-1">
            <div className="flex items-center justify-between">
                <Label className="text-sm">Footer (Optional)</Label>
                <span className={`text-xs ${isOverLimit ? 'text-destructive' : 'text-muted-foreground'}`}>
                    {charCount}/60
                </span>
            </div>
            <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                placeholder="Enter footer text (max 60 chars)"
                maxLength={60}
                className={`h-9 ${isOverLimit ? 'border-destructive' : ''}`}
            />
        </div>
    );
}
