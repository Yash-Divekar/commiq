/**
 * WhatsApp Workflow Builder - Error Classes
 * ==========================================
 * Re-exports from modular errors directory.
 */

// Error codes
export { ErrorCodes, type ErrorCode } from './errors/errorCodes';

// Error classes
export {
    WorkflowError,
    ValidationError,
    ConnectionError,
    APIError,
    type ValidationErrorDetail,
} from './errors/errorClasses';

// Factory functions
export {
    createValidationError,
    createSelfConnectionError,
    createDuplicateConnectionError,
    createActionAlreadyConnectedError,
    handleError,
    isWorkflowError,
    isValidationError,
} from './errors/errorFactory';
