/**
 * React Flow Integration Types
 * ============================
 * Types for React Flow compatibility
 */

import type { MessageType, InteractiveSubtype, HeaderType, NodeStatus } from './message.types';
import type { ExtraMeta } from './meta.types';
import type { WorkflowAction } from './action.types';
import type { WorkflowNode, ValidationDetail } from './node.types';
import type { WorkflowMetadata, WorkflowTrigger } from './metadata.types';

export interface FlowNodeData {
    [key: string]: unknown;
    type: MessageType;
    subtype?: InteractiveSubtype;
    header_type?: HeaderType;
    header_data?: string;
    body_data?: string;
    footer_data?: string;
    extra_meta?: ExtraMeta;
    status: NodeStatus;
    actions: WorkflowAction[];
    validationErrors: ValidationDetail[];
}

export interface TriggerNodeData {
    [key: string]: unknown;
    trigger: WorkflowTrigger;
    timestamp?: string;
}

export interface WorkflowState {
    nodes: WorkflowNode[];
    actions: WorkflowAction[];
    metadata: WorkflowMetadata;
}
