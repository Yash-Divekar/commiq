/**
 * Logger Utility for Workflows
 * ============================
 * Structured logging for workflow operations
 */

interface LogMetadata {
    [key: string]: any;
}

export class WorkflowLogger {
    private static formatMessage(operation: string, workflowId?: string, metadata?: LogMetadata): string {
        const parts = ['[Workflow'];

        if (workflowId) {
            parts.push(`:${workflowId}`);
        }

        parts.push(`] ${operation}`);

        if (metadata) {
            parts.push(JSON.stringify(metadata));
        }

        return parts.join(' ');
    }

    static info(operation: string, workflowId?: string, metadata?: LogMetadata): void {
        console.log(this.formatMessage(operation, workflowId, metadata));
    }

    static error(operation: string, error: Error, workflowId?: string, metadata?: LogMetadata): void {
        console.error(this.formatMessage(operation, workflowId, {
            ...metadata,
            error: error.message,
            stack: error.stack
        }));
    }

    static warn(operation: string, workflowId?: string, metadata?: LogMetadata): void {
        console.warn(this.formatMessage(operation, workflowId, metadata));
    }

    static debug(operation: string, workflowId?: string, metadata?: LogMetadata): void {
        if (process.env.NODE_ENV === 'development') {
            console.debug(this.formatMessage(operation, workflowId, metadata));
        }
    }
}
