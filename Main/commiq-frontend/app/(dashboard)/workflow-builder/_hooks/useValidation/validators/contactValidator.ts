/**
 * Contact Message Validator
 * =========================
 * Validates contact message type per Meta WhatsApp Cloud API
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

export const contactValidator: ValidatorFunction = ({ node }) => {
    const errors: ValidationDetail[] = [];

    if (node.type !== 'contact') return errors;

    // Contact name is required
    if (!node.extra_meta?.contact_name?.trim()) {
        errors.push({
            field: 'contact_name',
            message: 'Contact message requires a name',
            code: 'CONTACT_NAME_REQUIRED',
        });
    }

    // Phone number is required
    if (!node.extra_meta?.phone_number?.trim()) {
        errors.push({
            field: 'phone_number',
            message: 'Contact message requires a phone number',
            code: 'CONTACT_PHONE_REQUIRED',
        });
    }

    // Basic phone number format validation
    const phone = node.extra_meta?.phone_number;
    if (phone && !/^\+?[\d\s-]{7,20}$/.test(phone.replace(/\s/g, ''))) {
        errors.push({
            field: 'phone_number',
            message: 'Phone number format appears invalid',
            code: 'CONTACT_PHONE_INVALID',
        });
    }

    // Email format validation (if provided)
    const email = node.extra_meta?.email;
    if (email && email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push({
            field: 'email',
            message: 'Email format appears invalid',
            code: 'CONTACT_EMAIL_INVALID',
        });
    }

    return errors;
};
