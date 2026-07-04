/**
 * Types Module Index
 * ==================
 * Re-exports all types
 */

// Core
export type { Position, Dimensions, Viewport } from './core.types';

// Message types
export { MESSAGE_TYPES, INTERACTIVE_SUBTYPES, HEADER_TYPES, NODE_STATUS } from './message.types';
export type { MessageType, InteractiveSubtype, HeaderType, NodeStatus } from './message.types';

// Metadata
export type {
    LocationMeta, ContactMeta, MediaMeta, InteractiveMeta, ReactionMeta,
    TemplateMeta, TemplateComponent, TemplateParameter, FlowMeta, AudioMeta, StickerMeta, ExtraMeta,
} from './meta.types';

// Node
export type { WorkflowNode, ValidationDetail, ValidationResult } from './node.types';

// Action
export { ACTION_TYPES } from './action.types';
export type { ActionType, WorkflowAction, ConnectionState, SelectionState } from './action.types';

// Metadata/Triggers/Modes
export { TRIGGER_TYPES, WORKFLOW_MODES } from './metadata.types';
export type { TriggerType, WorkflowTrigger, WorkflowMetadata, WorkflowMode } from './metadata.types';

// Flow types
export type { FlowNodeData, TriggerNodeData, WorkflowState } from './flow.types';

// Constraints
export { WHATSAPP_CONSTRAINTS, NODE_TYPE_CONFIGS } from './constraints.types';
export type { WhatsAppConstraints, NodeTypeConfig } from './constraints.types';
