/**
 * Media Section Component
 * =======================
 * URL input for media types with format hints
 */

'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { MediaSectionProps } from './sectionTypes';

const MEDIA_CONFIG = {
    image: {
        label: 'Image URL',
        placeholder: 'https://example.com/image.jpg',
        hint: 'Supported: jpg, jpeg, png, webp',
    },
    video: {
        label: 'Video URL',
        placeholder: 'https://example.com/video.mp4',
        hint: 'Supported: mp4 (H.264)',
    },
    document: {
        label: 'Document URL',
        placeholder: 'https://example.com/doc.pdf',
        hint: 'Supported: pdf, doc, docx, xls, xlsx, ppt, pptx',
    },
    audio: {
        label: 'Audio URL',
        placeholder: 'https://example.com/audio.mp3',
        hint: 'Supported: mp3, aac, ogg, amr, wav',
    },
    sticker: {
        label: 'Sticker URL',
        placeholder: 'https://example.com/sticker.webp',
        hint: 'Must be .webp format (max 100KB static, 500KB animated)',
    },
};

export function MediaSection({
    value,
    onChange,
    onBlur,
    mediaType,
}: MediaSectionProps) {
    const config = MEDIA_CONFIG[mediaType];

    return (
        <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {mediaType.charAt(0).toUpperCase() + mediaType.slice(1)}
            </h4>
            <div className="space-y-1">
                <Label className="text-sm">{config.label} *</Label>
                <Input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={onBlur}
                    placeholder={config.placeholder}
                    className="h-9"
                />
                <p className="text-xs text-muted-foreground">{config.hint}</p>
            </div>
        </div>
    );
}
