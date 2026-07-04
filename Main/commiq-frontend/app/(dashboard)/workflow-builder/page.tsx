/**
 * WhatsApp Workflow Builder - Main Page
 * ======================================
 * Entry point for the workflow builder.
 * Full-page layout that fills all available space.
 */

'use client';

import { FlowProvider, WorkflowCanvas, CanvasToolbar } from './_components/Canvas';
import { PropertiesPanel } from './_components/PropertiesPanel';
import { ErrorBoundary } from './_components/ErrorBoundary';

// ============================================================================
// Page Component
// ============================================================================

export default function WorkflowBuilderPage() {
    return (
        <ErrorBoundary>
            <FlowProvider>
                <div className="flex flex-col h-[calc(100vh-var(--header-height))] w-full overflow-hidden bg-background">
                    {/* Toolbar */}
                    <CanvasToolbar />

                    {/* Main Content */}
                    <div className="flex flex-1 overflow-hidden">
                        {/* Canvas Area - Takes all remaining space */}
                        <div className="flex-1 relative overflow-hidden">
                            <WorkflowCanvas />
                        </div>

                        {/* Properties Panel - Fixed width */}
                        <PropertiesPanel />
                    </div>
                </div>
            </FlowProvider>
        </ErrorBoundary>
    );
}
