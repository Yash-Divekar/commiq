/**
 * Workflow Types & Interfaces
 * ===========================
 * Centralized type definitions for workflow system
 */

import type {
    WorkflowStatus,
    WorkflowMode,
    TriggerType,
    MessageType,
    InteractiveSubtype,
    HeaderType,
    ActionType
} from '../../../generated/prisma/enums.js';

// Re-export for convenience
export type { WorkflowMode };

// ============================================================================
// Request DTOs (from frontend)
// ============================================================================

export interface CreateWorkflowRequest {
    metadata: {
        name: string;
        description?: string;
        language?: string;
        phoneNumberId?: string;
        mode?: WorkflowMode;
        icon?: string;
        color?: string;
        triggers: TriggerInput[];
    };
    nodes: NodeInput[];
    actions: ActionInput[];
}

export interface TriggerInput {
    type: TriggerType;
    pattern: string;
    priority?: number;
    metadata?: Record<string, any>;
}

export interface NodeInput {
    id: string; // Frontend temp ID
    type: MessageType;
    subtype?: InteractiveSubtype;
    position?: { x: number; y: number };
    headerType?: HeaderType;
    headerData?: string;
    bodyData?: string;
    footerData?: string;
    extraMeta?: Record<string, any>;
}

export interface ActionInput {
    from_message_id: string; // Frontend temp ID
    to_message_id?: string; // Frontend temp ID (optional)
    action_type: ActionType;
    title: string;
    description?: string;
    delay_seconds?: number;
    orderIndex?: number;
    extra_data?: Record<string, any>;
}

// ============================================================================
// Response DTOs
// ============================================================================

export interface WorkflowResponse {
    id: string;
    name: string;
    description?: string;
    language: string;
    version: string;
    status: WorkflowStatus;
    organisationId: string;
    phoneNumberId?: string;
    createdAt: Date;
    updatedAt: Date;
    publishedAt?: Date;
    archivedAt?: Date;
}

export interface CompleteWorkflowResponse extends WorkflowResponse {
    triggers: TriggerResponse[];
    nodes: NodeResponse[];
    actions: ActionResponse[];
}

export interface TriggerResponse {
    id: string;
    type: TriggerType;
    pattern: string;
    priority: number;
    isActive: boolean;
    metadata?: Record<string, any>;
}

export interface NodeResponse {
    id: string;
    type: MessageType;
    subtype?: InteractiveSubtype;
    positionX?: number;
    positionY?: number;
    headerType?: HeaderType;
    headerData?: string;
    bodyData?: string;
    footerData?: string;
    extraMeta?: Record<string, any>;
    validationStatus: string;
    validationErrors?: any[];
}

export interface ActionResponse {
    id: string;
    fromMessageId: string;
    toMessageId?: string;
    actionType: ActionType;
    title: string;
    description?: string;
    delaySeconds?: number;
    orderIndex?: number;
    extraData?: Record<string, any>;
}

// ============================================================================
// Internal Types
// ============================================================================

export interface NodeIdMapping {
    [tempId: string]: string; // Maps frontend temp IDs to DB IDs
}

export interface GraphVerificationResult {
    isValid: boolean;
    errors: GraphError[];
    warnings: GraphWarning[];
}

export interface GraphError {
    type: 'ORPHANED_NODE' | 'CIRCULAR_REFERENCE' | 'MISSING_START_NODE' | 'DISCONNECTED_ACTION';
    message: string;
    nodeId?: string;
    actionId?: string;
}

export interface GraphWarning {
    type: 'MULTIPLE_START_NODES' | 'DEAD_END_NODE' | 'UNUSED_ACTION' | 'ORPHANED_NODE' | 'CIRCULAR_FLOW_DETECTED';
    message: string;
    nodeId?: string;
}
