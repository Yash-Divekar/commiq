/**
 * Validation Types
 * ================
 * Types for validation system
 */

import type { NodeStatus } from './node.types';

export interface ValidationDetail {
    field: string;
    message: string;
    code: string;
}

export interface ValidationResult {
    isValid: boolean;
    status: NodeStatus;
    errors: ValidationDetail[];
}
