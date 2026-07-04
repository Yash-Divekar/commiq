/**
 * Node Validation Logic
 * =====================
 * Validation functions for workflow nodes
 */

import type { WorkflowNode, ValidationDetail } from '../../_lib/types';

/**
 * Validate a node based on its type and return errors
 */
export function validateNode(node: WorkflowNode): ValidationDetail[] {
    const errors: ValidationDetail[] = [];

    switch (node.type) {
        case 'text':
            if (!node.body_data?.trim()) {
                errors.push({ field: 'body_data', message: 'Message text is required', code: 'REQUIRED' });
            } else if (node.body_data.length > 4096) {
                errors.push({ field: 'body_data', message: 'Text exceeds 4096 character limit', code: 'MAX_LENGTH' });
            }
            break;

        case 'image':
        case 'video':
        case 'document':
            if (!node.header_data?.trim()) {
                errors.push({ field: 'header_data', message: 'Media URL is required', code: 'REQUIRED' });
            }
            break;

        case 'interactive':
            if (!node.body_data?.trim()) {
                errors.push({ field: 'body_data', message: 'Message body is required', code: 'REQUIRED' });
            } else if (node.body_data.length > 1024) {
                errors.push({ field: 'body_data', message: 'Body exceeds 1024 character limit', code: 'MAX_LENGTH' });
            }
            break;

        case 'location':
            if (node.extra_meta?.latitude === undefined || node.extra_meta?.longitude === undefined) {
                errors.push({ field: 'extra_meta.latitude', message: 'Location coordinates are required', code: 'REQUIRED' });
            }
            break;

        case 'contact':
            if (!node.extra_meta?.contact_name) {
                errors.push({ field: 'extra_meta.contact_name', message: 'Contact name is required', code: 'REQUIRED' });
            }
            if (!node.extra_meta?.phone_number) {
                errors.push({ field: 'extra_meta.phone_number', message: 'Phone number is required', code: 'REQUIRED' });
            }
            break;
    }

    return errors;
}
