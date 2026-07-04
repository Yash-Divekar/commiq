/**
 * Trigger and Metadata Types
 * ==========================
 * Workflow triggers, modes, and metadata
 */

// ============================================================================
// Trigger Types
// ============================================================================

export const TRIGGER_TYPES = ['literal', 'starts_with', 'ends_with', 'contains', 'event'] as const;
export type TriggerType = (typeof TRIGGER_TYPES)[number];

export interface WorkflowTrigger {
    type: TriggerType;
    value: string;
}

// ============================================================================
// Workflow Mode
// ============================================================================

/**
 * Workflow execution mode
 * - STATELESS: Each message is independent, button ID = action ID routing
 * - STATEFUL: Maintains conversation session, tracks progress through nodes
 */
export const WORKFLOW_MODES = ['stateless', 'stateful'] as const;
export type WorkflowMode = (typeof WORKFLOW_MODES)[number];

// ============================================================================
// Workflow Metadata
// ============================================================================

export interface WorkflowMetadata {
    id?: string;
    name: string;
    description?: string;
    language: string;
    version: string;
    mode: WorkflowMode;
    /** Workflow icon identifier (e.g., 'bot', 'zap', 'brain') */
    icon?: string;
    /** Workflow color hex code (e.g., '#3b82f6') */
    color?: string;
    triggers: WorkflowTrigger[];
    startNodeId?: string;
    published: boolean;
    created_at: string;
    updated_at?: string;
}
