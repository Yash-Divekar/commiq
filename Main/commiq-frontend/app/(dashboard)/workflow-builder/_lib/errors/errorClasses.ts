/**
 * Error Classes
 * =============
 * Custom error classes for workflow builder
 */

import { ErrorCodes, type ErrorCode } from './errorCodes';

export class WorkflowError extends Error {
    public readonly code: ErrorCode;
    public readonly details?: unknown;
    public readonly timestamp: Date;

    constructor(message: string, code: ErrorCode = ErrorCodes.UNKNOWN, details?: unknown) {
        super(message);
        this.name = 'WorkflowError';
        this.code = code;
        this.details = details;
        this.timestamp = new Date();

        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, WorkflowError);
        }
    }

    toUserMessage(): string {
        return this.message;
    }

    toJSON() {
        return {
            name: this.name,
            message: this.message,
            code: this.code,
            details: this.details,
            timestamp: this.timestamp.toISOString(),
        };
    }
}

export interface ValidationErrorDetail {
    field: string;
    message: string;
    code: ErrorCode;
    value?: unknown;
}

export class ValidationError extends WorkflowError {
    public readonly errors: ValidationErrorDetail[];

    constructor(message: string, errors: ValidationErrorDetail[] = []) {
        super(message, ErrorCodes.VALIDATION_FAILED, errors);
        this.name = 'ValidationError';
        this.errors = errors;
    }

    getFieldErrors(field: string): ValidationErrorDetail[] {
        return this.errors.filter((e) => e.field === field);
    }

    hasFieldError(field: string): boolean {
        return this.errors.some((e) => e.field === field);
    }

    override toUserMessage(): string {
        if (this.errors.length === 0) return this.message;
        return this.errors.map((e) => e.message).join(', ');
    }
}

export class ConnectionError extends WorkflowError {
    public readonly fromNodeId?: string;
    public readonly toNodeId?: string;
    public readonly actionId?: string;

    constructor(
        message: string,
        code: ErrorCode = ErrorCodes.INVALID_CONNECTION,
        details?: { fromNodeId?: string; toNodeId?: string; actionId?: string }
    ) {
        super(message, code, details);
        this.name = 'ConnectionError';
        this.fromNodeId = details?.fromNodeId;
        this.toNodeId = details?.toNodeId;
        this.actionId = details?.actionId;
    }
}

export class APIError extends WorkflowError {
    public readonly statusCode?: number;
    public readonly endpoint?: string;

    constructor(
        message: string,
        code: ErrorCode = ErrorCodes.API_ERROR,
        details?: { statusCode?: number; endpoint?: string; response?: unknown }
    ) {
        super(message, code, details);
        this.name = 'APIError';
        this.statusCode = details?.statusCode;
        this.endpoint = details?.endpoint;
    }

    override toUserMessage(): string {
        switch (this.statusCode) {
            case 401: return 'Please log in to continue';
            case 403: return 'You do not have permission';
            case 404: return 'Resource not found';
            case 429: return 'Too many requests';
            case 500: return 'Server error';
            default: return this.message;
        }
    }
}
