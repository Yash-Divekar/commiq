/**
 * Action/Button Validator
 * =======================
 * Validates workflow actions including duplicate title detection
 */

import type { ValidatorContext, ValidatorFunction } from '../validationTypes';
import type { ValidationDetail } from '../../../_lib/types';

// Meta limits
const ACTION_TITLE_MAX_LENGTH = 100;
const BUTTON_TITLE_MAX_LENGTH = 20;

export const actionValidator: ValidatorFunction = ({ node, actions }) => {
    const errors: ValidationDetail[] = [];

    // Get actions for this node
    const nodeActions = actions.filter((a) => a.from_message_id === node.id);

    if (nodeActions.length === 0) return errors;

    // Determine max title length based on message type
    const maxTitleLength = node.type === 'interactive'
        ? BUTTON_TITLE_MAX_LENGTH
        : ACTION_TITLE_MAX_LENGTH;

    // Validate each action
    nodeActions.forEach((action, index) => {
        // Title required
        if (!action.title?.trim()) {
            errors.push({
                field: `action.${index}`,
                message: `Action ${index + 1} must have a title`,
                code: 'ACTION_TITLE_REQUIRED',
            });
        }

        // Title length
        if (action.title && action.title.length > maxTitleLength) {
            errors.push({
                field: `action.${index}`,
                message: `Action ${index + 1} title exceeds ${maxTitleLength} characters`,
                code: 'ACTION_TITLE_TOO_LONG',
            });
        }
    });

    // Duplicate title validation (Meta WhatsApp API requirement)
    if (node.type === 'interactive' && nodeActions.length > 1) {
        const titles = nodeActions
            .map((a) => a.title?.trim().toLowerCase())
            .filter(Boolean) as string[];

        const titleCounts = titles.reduce((acc, title) => {
            acc[title] = (acc[title] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const duplicateTitles = Object.entries(titleCounts)
            .filter(([_, count]) => count > 1)
            .map(([title]) => title);

        if (duplicateTitles.length > 0) {
            errors.push({
                field: 'actions',
                message: `Duplicate button titles not allowed: "${duplicateTitles.join('", "')}"`,
                code: 'DUPLICATE_BUTTON_TITLE',
            });

            // Mark individual duplicates
            nodeActions.forEach((action, index) => {
                const normalizedTitle = action.title?.trim().toLowerCase();
                if (normalizedTitle && duplicateTitles.includes(normalizedTitle)) {
                    errors.push({
                        field: `action.${index}.title`,
                        message: `Button title "${action.title}" is duplicated`,
                        code: 'DUPLICATE_BUTTON_TITLE',
                    });
                }
            });
        }
    }

    return errors;
};
