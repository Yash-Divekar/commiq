/**
 * Interactive Header Section Component
 * ====================================
 * Header type selector and header content
 */

'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { HeaderType } from '../../../../_lib/types';

interface InteractiveHeaderSectionProps {
    headerType: HeaderType;
    headerData: string;
    onHeaderTypeChange: (type: HeaderType) => void;
    onHeaderDataChange: (value: string) => void;
    onBlur: () => void;
}

const HEADER_TYPE_OPTIONS = [
    { value: 'none', label: 'No Header' },
    { value: 'text', label: 'Text' },
    { value: 'image', label: 'Image' },
    { value: 'video', label: 'Video' },
    { value: 'document', label: 'Document' },
];

const HEADER_PLACEHOLDERS: Record<string, string> = {
    text: 'Enter header text (max 60 chars)',
    image: 'https://example.com/image.jpg',
    video: 'https://example.com/video.mp4',
    document: 'https://example.com/doc.pdf',
};

export function InteractiveHeaderSection({
    headerType,
    headerData,
    onHeaderTypeChange,
    onHeaderDataChange,
    onBlur,
}: InteractiveHeaderSectionProps) {
    return (
        <div className="space-y-2">
            <Label className="text-sm">Header Type</Label>
            <Select
                value={headerType}
                onValueChange={(value) => onHeaderTypeChange(value as HeaderType)}
            >
                <SelectTrigger className="h-9">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {HEADER_TYPE_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            {headerType !== 'none' && (
                <div className="space-y-1 mt-2">
                    <Label className="text-sm">
                        {headerType === 'text' ? 'Header Text' : 'Media URL'}
                    </Label>
                    <Input
                        value={headerData}
                        onChange={(e) => onHeaderDataChange(e.target.value)}
                        onBlur={onBlur}
                        placeholder={HEADER_PLACEHOLDERS[headerType] || ''}
                        maxLength={headerType === 'text' ? 60 : undefined}
                        className="h-9"
                    />
                </div>
            )}
        </div>
    );
}
