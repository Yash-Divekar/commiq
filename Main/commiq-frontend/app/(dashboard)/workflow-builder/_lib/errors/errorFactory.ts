/**
 * Error Factory Functions
 * =======================
 * Factory functions and utilities for error creation
 */

import { ErrorCodes, type ErrorCode } from './errorCodes';
import { WorkflowError, ValidationError, ConnectionError } from './errorClasses';

export const createValidationError = (
    field: string,
    message: string,
    code: ErrorCode = ErrorCodes.VALIDATION_FAILED
): ValidationError => {
    return new ValidationError(message, [{ field, message, code }]);
};

export const createSelfConnectionError = (nodeId: string): ConnectionError => {
    return new ConnectionError('Cannot connect a node to itself', ErrorCodes.SELF_CONNECTION, {
        fromNodeId: nodeId,
        toNodeId: nodeId,
    });
};

export const createDuplicateConnectionError = (fromNodeId: string, toNodeId: string): ConnectionError => {
    return new ConnectionError('Connection already exists', ErrorCodes.DUPLICATE_CONNECTION, {
        fromNodeId,
        toNodeId,
    });
};

export const createActionAlreadyConnectedError = (actionId: string): ConnectionError => {
    return new ConnectionError('Action already connected', ErrorCodes.ACTION_ALREADY_CONNECTED, {
        actionId,
    });
};

export const handleError = (error: unknown): WorkflowError => {
    if (error instanceof WorkflowError) return error;

    if (error instanceof Error) {
        return new WorkflowError(error.message, ErrorCodes.UNKNOWN, {
            originalError: error.name,
            stack: error.stack,
        });
    }

    return new WorkflowError('An unexpected error occurred', ErrorCodes.UNKNOWN, { error });
};

export const isWorkflowError = (error: unknown): error is WorkflowError => {
    return error instanceof WorkflowError;
};

export const isValidationError = (error: unknown): error is ValidationError => {
    return error instanceof ValidationError;
};
