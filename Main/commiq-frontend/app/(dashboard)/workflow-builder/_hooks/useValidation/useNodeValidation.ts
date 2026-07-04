/**
 * Node Validation Hook
 * ====================
 * Simplified hook using composed validators
 */

'use client';

import { useCallback } from 'react';
import type { WorkflowNode, WorkflowAction, ValidationDetail } from '../../_lib/types';
import { allValidators } from './validators';

interface NodeValidationResult {
    isValid: boolean;
    errors: ValidationDetail[];
}

export function useNodeValidation() {
    /**
     * Validate a single node based on its type and content
     */
    const validateNode = useCallback(
        (node: WorkflowNode, actions: WorkflowAction[]): NodeValidationResult => {
            const errors = allValidators({ node, actions });
            return {
                isValid: errors.length === 0,
                errors,
            };
        },
        []
    );

    return { validateNode };
}
