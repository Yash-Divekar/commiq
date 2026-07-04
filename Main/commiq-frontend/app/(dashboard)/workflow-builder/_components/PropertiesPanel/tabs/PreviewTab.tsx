/**
 * WhatsApp Workflow Builder - Preview Tab
 * ========================================
 * WhatsApp-style message preview component.
 */

'use client';

import { memo, useMemo } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useActionStore } from '../../../_store/actionStore';
import { PreviewBubble } from './PreviewBubble';
import type { WorkflowNode } from '../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

interface PreviewTabProps {
    node: WorkflowNode;
}

// ============================================================================
// WhatsApp Background Pattern
// ============================================================================

const WHATSAPP_PATTERN = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

// ============================================================================
// Component
// ============================================================================

function PreviewTabComponent({ node }: PreviewTabProps) {
    const allActions = useActionStore((state) => state.actions);

    const actions = useMemo(
        () => allActions.filter((a) => a.from_message_id === node.id),
        [allActions, node.id]
    );

    return (
        <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
                {/* Preview Header */}
                <div className="text-center space-y-1">
                    <h3 className="text-sm font-medium">Message Preview</h3>
                    <p className="text-xs text-muted-foreground">
                        How your message will appear in WhatsApp
                    </p>
                </div>

                {/* WhatsApp Chat Background */}
                <div className="rounded-xl overflow-hidden border bg-[#e5ddd5] dark:bg-[#0b141a] p-4">
                    <div className="relative" style={{ backgroundImage: WHATSAPP_PATTERN }}>
                        <div className="flex justify-end">
                            <PreviewBubble node={node} actions={actions} />
                        </div>
                    </div>
                </div>

                {/* Preview Info */}
                <div className="text-center">
                    <p className="text-xs text-muted-foreground">
                        This is a preview. Actual appearance may vary slightly.
                    </p>
                </div>
            </div>
        </ScrollArea>
    );
}

export const PreviewTab = memo(PreviewTabComponent);
