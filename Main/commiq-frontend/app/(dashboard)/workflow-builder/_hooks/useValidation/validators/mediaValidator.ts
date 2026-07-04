/**
 * Media Validator
 * ===============
 * Validates image, video, document, audio, sticker message types
 * per Meta WhatsApp Cloud API specifications
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

const MEDIA_TYPES = ['image', 'video', 'document', 'audio', 'sticker'] as const;

const MEDIA_LABELS: Record<string, string> = {
    image: 'Image',
    video: 'Video',
    document: 'Document',
    audio: 'Audio',
    sticker: 'Sticker',
};

export const mediaValidator: ValidatorFunction = ({ node }) => {
    const errors: ValidationDetail[] = [];

    if (!MEDIA_TYPES.includes(node.type as any)) return errors;

    const mediaUrl = node.extra_meta?.url || node.header_data;
    const label = MEDIA_LABELS[node.type] || 'Media';

    // URL is required for all media types
    if (!mediaUrl?.trim()) {
        errors.push({
            field: 'media',
            message: `${label} message must have a URL or file`,
            code: `${node.type.toUpperCase()}_REQUIRED`,
        });
    }

    // Sticker-specific validation
    if (node.type === 'sticker' && mediaUrl) {
        // Check for .webp extension (optional but recommended)
        if (!mediaUrl.toLowerCase().includes('.webp')) {
            errors.push({
                field: 'media',
                message: 'Sticker should be in .webp format',
                code: 'STICKER_FORMAT_WARNING',
            });
        }
    }

    return errors;
};
