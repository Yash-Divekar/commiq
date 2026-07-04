/**
 * Workflow List Types
 * ===================
 * Type definitions for workflow list page
 */

// ============================================================================
// API Response Types
// ============================================================================

export type WorkflowStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export interface WorkflowTrigger {
    id: string;
    type: string;
    pattern: string;
    priority: number;
    isActive: boolean;
}

export interface WorkflowListItem {
    id: string;
    name: string;
    description: string | null;
    status: WorkflowStatus;
    language: string;
    phoneNumberId: string | null;
    createdAt: string;
    updatedAt: string;
    publishedAt: string | null;
    triggers: WorkflowTrigger[];
    _count: {
        messageNodes: number;
        actions: number;
    };
    // Metadata for preview (optional - added by screenshot capture)
    metadata?: {
        previewImageUrl?: string;
        treeDepth?: number;
    } | null;
}

export interface WorkflowListResponse {
    workflows: WorkflowListItem[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

// ============================================================================
// Component Props Types
// ============================================================================

export interface WorkflowCardProps {
    workflow: WorkflowListItem;
    onEdit: (id: string) => void;
    onToggleActive: (id: string, currentStatus: WorkflowStatus) => void;
    onDelete: (id: string) => void;
}

export interface CardHeaderProps {
    name: string;
    language: string;
    onEdit: () => void;
    isActive: boolean;
    onToggleActive: () => void;
}

export interface CardPreviewProps {
    nodeCount: number;
    actionCount: number;
}

export interface TriggerBadgesProps {
    triggers: WorkflowTrigger[];
    maxVisible?: number;
}

// ============================================================================
// Hook Types
// ============================================================================

export interface UseWorkflowsOptions {
    status?: WorkflowStatus;
    page?: number;
    limit?: number;
}

export interface UseWorkflowsReturn {
    workflows: WorkflowListItem[];
    total: number;
    isLoading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}
