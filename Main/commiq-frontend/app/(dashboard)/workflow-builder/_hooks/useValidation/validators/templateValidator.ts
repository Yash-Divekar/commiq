/**
 * Template Message Validator
 * ==========================
 * Validates template message type per Meta WhatsApp Cloud API
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

// Meta limits
const TEMPLATE_NAME_MAX_LENGTH = 512;
const TEMPLATE_NAME_PATTERN = /^[a-z0-9_]+$/;

export const templateValidator: ValidatorFunction = ({ node }) => {
    const errors: ValidationDetail[] = [];

    if (node.type !== 'template') return errors;

    const templateName = node.extra_meta?.template_name;
    const languageCode = node.extra_meta?.language_code;

    // Template name is required
    if (!templateName?.trim()) {
        errors.push({
            field: 'template_name',
            message: 'Template message requires template name',
            code: 'TEMPLATE_NAME_REQUIRED',
        });
    } else {
        // Template name format (lowercase, alphanumeric, underscores only)
        if (!TEMPLATE_NAME_PATTERN.test(templateName)) {
            errors.push({
                field: 'template_name',
                message: 'Template name must be lowercase with only letters, numbers, and underscores',
                code: 'INVALID_TEMPLATE_NAME',
            });
        }

        // Length limit
        if (templateName.length > TEMPLATE_NAME_MAX_LENGTH) {
            errors.push({
                field: 'template_name',
                message: `Template name exceeds ${TEMPLATE_NAME_MAX_LENGTH} characters`,
                code: 'TEMPLATE_NAME_TOO_LONG',
            });
        }
    }

    // Language code is required
    if (!languageCode?.trim()) {
        errors.push({
            field: 'language_code',
            message: 'Template message requires language code',
            code: 'TEMPLATE_LANGUAGE_REQUIRED',
        });
    } else {
        // Basic language code format validation (e.g., en_US, es_ES)
        if (!/^[a-z]{2}(_[A-Z]{2})?$/.test(languageCode)) {
            errors.push({
                field: 'language_code',
                message: 'Invalid language code format (e.g., en_US, es)',
                code: 'TEMPLATE_LANGUAGE_INVALID',
            });
        }
    }

    return errors;
};
