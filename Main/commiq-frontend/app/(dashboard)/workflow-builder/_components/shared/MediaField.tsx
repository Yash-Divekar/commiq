/**
 * Shared Components - MediaField
 * ==============================
 * Reusable media URL/file input.
 */

import { Input } from '@/components/ui/input';
import { FormField } from './FormField';

type MediaType = 'image' | 'video' | 'document' | 'audio' | 'sticker';

interface MediaFieldProps {
    value: string;
    onChange: (value: string) => void;
    mediaType: MediaType;
    label?: string;
    error?: string;
}

const MEDIA_CONFIG: Record<MediaType, { placeholder: string; accept: string }> = {
    image: {
        placeholder: 'https://example.com/image.jpg',
        accept: '.jpg,.jpeg,.png',
    },
    video: {
        placeholder: 'https://example.com/video.mp4',
        accept: '.mp4,.3gp',
    },
    document: {
        placeholder: 'https://example.com/document.pdf',
        accept: '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx',
    },
    audio: {
        placeholder: 'https://example.com/audio.mp3',
        accept: '.mp3,.ogg,.aac,.amr',
    },
    sticker: {
        placeholder: 'https://example.com/sticker.webp',
        accept: '.webp',
    },
};

export function MediaField({
    value,
    onChange,
    mediaType,
    label,
    error,
}: MediaFieldProps) {
    const config = MEDIA_CONFIG[mediaType];
    const defaultLabel = mediaType.charAt(0).toUpperCase() + mediaType.slice(1) + ' URL';

    return (
        <FormField
            label={label || defaultLabel}
            required
            error={error}
        >
            <Input
                type="url"
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={config.placeholder}
            />
        </FormField>
    );
}
