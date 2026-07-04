/**
 * Workflows List Page
 * ===================
 * Main page displaying all workflows in a compact card layout
 */

'use client';

import { useWorkflows, useWorkflowActions } from './_hooks';
import {
    WorkflowCard,
    WorkflowCardSkeletonGrid,
    EmptyState,
    ErrorState,
    DeleteConfirmDialog,
} from './_components';
import { WorkflowGrid } from './_components/WorkflowGrid';
import { PageHeader } from './_components/PageHeader';

export default function WorkflowsPage() {
    const { workflows, isLoading, error, refetch } = useWorkflows();
    const {
        handleEdit,
        handleCreate,
        handleToggleActive,
        handleDeleteClick,
        handleDeleteConfirm,
        handleDeleteCancel,
        deleteTarget,
        isDeleting,
        isToggling,
    } = useWorkflowActions(refetch);

    const onDelete = (id: string) => {
        const workflow = workflows.find((w) => w.id === id);
        if (workflow) handleDeleteClick(id, workflow.name);
    };

    return (
        <div className="min-h-full px-6">
            <PageHeader
                title="Workflows"
                subtitle="Create and manage your WhatsApp automation workflows"
                onCreate={handleCreate}
            />

            {/* Loading */}
            {isLoading && (
                <div className="flex flex-wrap gap-3 p-4">
                    <WorkflowCardSkeletonGrid count={6} />
                </div>
            )}

            {/* Error */}
            {!isLoading && error && <ErrorState message={error} onRetry={refetch} />}

            {/* Empty */}
            {!isLoading && !error && workflows.length === 0 && (
                <EmptyState onCreate={handleCreate} />
            )}

            {/* Grid */}
            {!isLoading && !error && workflows.length > 0 && (
                <WorkflowGrid>
                    {workflows.map((workflow) => (
                        <WorkflowCard
                            key={workflow.id}
                            workflow={workflow}
                            onEdit={handleEdit}
                            onToggleActive={handleToggleActive}
                            onDelete={onDelete}
                            isToggling={isToggling === workflow.id}
                        />
                    ))}
                </WorkflowGrid>
            )}

            <DeleteConfirmDialog
                open={!!deleteTarget}
                onOpenChange={(open) => !open && handleDeleteCancel()}
                workflowName={deleteTarget?.name || ''}
                onConfirm={handleDeleteConfirm}
                isDeleting={isDeleting}
            />
        </div>
    );
}
