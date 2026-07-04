/**
 * Text Options Section
 * ====================
 * Preview toggle for text messages
 */

'use client';

import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

interface TextOptionsSectionProps {
    enablePreview: boolean;
    onChange: (enabled: boolean) => void;
}

export function TextOptionsSection({ enablePreview, onChange }: TextOptionsSectionProps) {
    return (
        <div className="flex items-center space-x-2">
            <Checkbox
                id="enable-preview"
                checked={enablePreview}
                onCheckedChange={(checked) => onChange(checked === true)}
            />
            <Label htmlFor="enable-preview" className="text-sm cursor-pointer">
                Enable Preview (shows link preview for URLs)
            </Label>
        </div>
    );
}
