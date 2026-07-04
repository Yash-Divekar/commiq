/**
 * API Types
 * =========
 * Type definitions for workflow API
 */

export interface WorkflowMetadata {
    name: string;
    description?: string;
    language?: string;
    phoneNumberId?: string;
    triggers: {
        type: string;
        pattern: string;
        priority?: number;
        metadata?: Record<string, any>;
    }[];
}

export interface WorkflowNode {
    id: string;
    type: string;
    subtype?: string;
    position?: { x: number; y: number };
    headerType?: string;
    headerData?: string;
    bodyData?: string;
    footerData?: string;
    extraMeta?: Record<string, any>;
}

export interface WorkflowAction {
    from_message_id: string;
    to_message_id?: string;
    action_type: string;
    title: string;
    description?: string;
    delay_seconds?: number;
    orderIndex?: number;
    extra_data?: Record<string, any>;
}

export interface CreateWorkflowPayload {
    metadata: WorkflowMetadata;
    nodes: WorkflowNode[];
    actions: WorkflowAction[];
    previewMetadata?: {
        previewImageUrl?: string;
        treeDepth?: number;
    };
}

export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface ListWorkflowsParams {
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
    page?: number;
    limit?: number;
    phoneNumberId?: string;
}

export interface UpdateWorkflowPayload {
    name?: string;
    description?: string;
    language?: string;
    phoneNumberId?: string;
}
