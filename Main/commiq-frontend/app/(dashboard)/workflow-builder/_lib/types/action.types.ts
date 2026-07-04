/**
 * Action Types
 * ============
 * WorkflowAction interface and connection types for message routing
 */

// ============================================================================
// Action Type Constants
// ============================================================================

/**
 * Action types supported by the workflow builder:
 * - reply: Quick reply button
 * - list: List selection item
 * - cta_url: Call-to-action URL button
 * - location_request: Location request action
 * - link_workflow: Link to another workflow (for modular flows)
 */
export const ACTION_TYPES = [
    'reply',
    'list',
    'cta_url',
    'location_request',
    'link_workflow',
] as const;
export type ActionType = (typeof ACTION_TYPES)[number];

// ============================================================================
// Workflow Action Interface
// ============================================================================

export interface WorkflowAction {
    id: string;
    from_message_id: string;
    /** Target message node ID (mutually exclusive with to_workflow_id) */
    to_message_id?: string;
    /** Target workflow ID for workflow linking (mutually exclusive with to_message_id) */
    to_workflow_id?: string;
    action_type: ActionType;
    title: string;
    description?: string;
    url?: string;
    phone_number?: string;
    delay_seconds?: number;
    /** Order index for sorting actions within a node */
    order_index?: number;
    created_at: string;
    updated_at?: string;
}

// ============================================================================
// Connection State Types
// ============================================================================

export interface ConnectionState {
    fromNodeId: string;
    actionId: string;
}

export interface SelectionState {
    selectedNodeId: string | null;
    selectedActionId: string | null;
}
