/**
 * WhatsApp Workflow Builder - Flow Provider
 * ==========================================
 * React Flow provider wrapper.
 */

'use client';

import { ReactFlowProvider } from '@xyflow/react';
import { TooltipProvider } from '@/components/ui/tooltip';

// ============================================================================
// Provider Component
// ============================================================================

interface FlowProviderProps {
    children: React.ReactNode;
}

export function FlowProvider({ children }: FlowProviderProps) {
    return (
        <ReactFlowProvider>
            <TooltipProvider delayDuration={300}>
                {children}
            </TooltipProvider>
        </ReactFlowProvider>
    );
}
