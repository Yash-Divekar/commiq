/**
 * Reaction Message Validator
 * ==========================
 * Validates reaction message type per Meta WhatsApp Cloud API
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

// Basic emoji regex pattern
const EMOJI_PATTERN = /^[\p{Emoji}]+$/u;

export const reactionValidator: ValidatorFunction = ({ node }) => {
    const errors: ValidationDetail[] = [];

    if (node.type !== 'reaction') return errors;

    // Emoji is required
    if (!node.extra_meta?.emoji?.trim()) {
        errors.push({
            field: 'emoji',
            message: 'Reaction message requires an emoji',
            code: 'REACTION_EMOJI_REQUIRED',
        });
    } else {
        const emoji = node.extra_meta.emoji.trim();
        // Check if it's a valid emoji (basic check)
        if (!EMOJI_PATTERN.test(emoji) && emoji.length > 4) {
            errors.push({
                field: 'emoji',
                message: 'Please enter a valid emoji',
                code: 'REACTION_EMOJI_INVALID',
            });
        }
    }

    // Message ID is required
    if (!node.extra_meta?.message_id?.trim()) {
        errors.push({
            field: 'message_id',
            message: 'Reaction message requires target message ID',
            code: 'REACTION_MESSAGE_ID_REQUIRED',
        });
    }

    return errors;
};
