/**
 * Text Message Validator
 * ======================
 * Validates text message type per Meta WhatsApp Cloud API
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

// Meta limits
const TEXT_BODY_MAX_LENGTH = 4096;

export const textValidator: ValidatorFunction = ({ node }) => {
    const errors: ValidationDetail[] = [];

    if (node.type !== 'text') return errors;

    // Body is required
    if (!node.body_data?.trim()) {
        errors.push({
            field: 'body_data',
            message: 'Text message must have body content',
            code: 'TEXT_BODY_REQUIRED',
        });
    }

    // Body length limit
    if (node.body_data && node.body_data.length > TEXT_BODY_MAX_LENGTH) {
        errors.push({
            field: 'body_data',
            message: `Text body exceeds ${TEXT_BODY_MAX_LENGTH} character limit`,
            code: 'TEXT_BODY_TOO_LONG',
        });
    }

    return errors;
};
