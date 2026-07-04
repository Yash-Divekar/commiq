/**
 * Validation Types
 * ================
 * Shared types for validation system
 */

import type { WorkflowNode, WorkflowAction, ValidationDetail } from '../../_lib/types';

export interface ValidatorContext {
    node: WorkflowNode;
    actions: WorkflowAction[];
}

export type ValidatorFunction = (context: ValidatorContext) => ValidationDetail[];

/**
 * Compose multiple validators into one
 */
export function composeValidators(...validators: ValidatorFunction[]): ValidatorFunction {
    return (context: ValidatorContext) => {
        const errors: ValidationDetail[] = [];
        for (const validator of validators) {
            errors.push(...validator(context));
        }
        return errors;
    };
}
