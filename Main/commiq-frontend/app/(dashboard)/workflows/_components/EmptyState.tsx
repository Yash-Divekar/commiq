/**
 * EmptyState Component
 * ====================
 * Displayed when no workflows exist
 */

import { FolderOpen, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
    onCreate: () => void;
}

export function EmptyState({ onCreate }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <FolderOpen className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-1">No workflows yet</h3>
            <p className="text-sm text-muted-foreground text-center max-w-sm mb-6">
                Create your first workflow to automate WhatsApp conversations
            </p>
            <Button onClick={onCreate} className="gap-2">
                <Plus className="w-4 h-4" />
                Create Workflow
            </Button>
        </div>
    );
}
