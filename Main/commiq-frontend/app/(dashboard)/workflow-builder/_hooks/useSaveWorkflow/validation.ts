/**
 * Workflow Validation
 * ===================
 * Validates workflow state before save
 */

import { getWorkflowState } from '../../_store';

export interface ValidationResult {
    valid: boolean;
    errors: string[];
}

export function validateWorkflow(): ValidationResult {
    const state = getWorkflowState();
    const errors: string[] = [];

    // Metadata validation
    if (!state.metadata.name?.trim()) {
        errors.push('Workflow name is required');
    } else if (state.metadata.name.length > 255) {
        errors.push('Workflow name must be less than 255 characters');
    }

    // Trigger validation
    if (!state.metadata.triggers || state.metadata.triggers.length === 0) {
        errors.push('At least one trigger keyword is required');
    } else {
        state.metadata.triggers.forEach((trigger, index) => {
            if (!trigger.value?.trim()) {
                errors.push(`Trigger ${index + 1} pattern cannot be empty`);
            }
        });
    }

    // Node validation
    if (state.nodes.length === 0) {
        errors.push('Workflow must have at least one message node');
    }

    // Invalid nodes
    const invalidNodes = state.nodes.filter((node) => node.status === 'invalid');
    if (invalidNodes.length > 0) {
        errors.push(`${invalidNodes.length} node(s) have validation errors`);
    }

    // Required content
    state.nodes.forEach((node, index) => {
        if (node.type === 'text' && !node.body_data?.trim()) {
            errors.push(`Text node ${index + 1} requires body content`);
        }
    });

    // Action validation
    const invalidActions = state.actions.filter((action) => !action.title?.trim());
    if (invalidActions.length > 0) {
        errors.push(`${invalidActions.length} action(s) have empty titles`);
    }

    return { valid: errors.length === 0, errors };
}
