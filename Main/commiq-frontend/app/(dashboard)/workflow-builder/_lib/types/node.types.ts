/**
 * Workflow Node Types
 * ===================
 * WorkflowNode interface and related types
 */

import type { Position, Dimensions } from './core.types';
import type { MessageType, InteractiveSubtype, HeaderType, NodeStatus } from './message.types';
import type { ExtraMeta } from './meta.types';
import type { WorkflowAction } from './action.types';

export interface WorkflowNode {
    id: string;
    type: MessageType;
    subtype?: InteractiveSubtype;
    position: Position;
    header_type?: HeaderType;
    header_data?: string;
    body_data?: string;
    footer_data?: string;
    extra_meta?: ExtraMeta;
    status: NodeStatus;
    created_at: string;
    updated_at?: string;
    _dimensions?: Dimensions;
    _actions?: WorkflowAction[];
}

// Validation types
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
