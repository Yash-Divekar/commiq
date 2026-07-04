/**
 * Node Type Buttons Component
 * ============================
 * Container for node type buttons with scroll and dropdown support.
 */

'use client';

import { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
    useToolbarScrollMode,
    useShowToolbarScrollbar,
    usePinnedNodeTypes,
    useCanvasSettingsStore
} from '../../../../_store/canvasSettingsStore';
import type { MessageType } from '../../../../_lib/types';
import { NODE_TYPE_BUTTONS } from './nodeTypeButtons.constants';
import { NodeTypeButton } from './NodeTypeButton';
import { NodeTypeDropdown } from './NodeTypeDropdown';
import { WorkflowLinkButton } from './WorkflowLinkButton';
import { useToolbarScroll } from './useToolbarScroll';

// ============================================================================
// Component Props
// ============================================================================

interface NodeTypeButtonsProps {
    onAddNode: (type: MessageType) => void;
    onAddWorkflowLink?: () => void;
    className?: string;
}

// ============================================================================
// Component
// ============================================================================

export function NodeTypeButtons({ onAddNode, onAddWorkflowLink, className }: NodeTypeButtonsProps) {
    const scrollMode = useToolbarScrollMode();
    const showScrollbar = useShowToolbarScrollbar();
    const pinnedTypes = usePinnedNodeTypes();
    const togglePinnedNodeType = useCanvasSettingsStore((state) => state.togglePinnedNodeType);

    const { containerRef, hiddenTypes, scroll, onWheel } = useToolbarScroll({ scrollMode });

    // Sort buttons: Pinned first
    const sortedButtons = useMemo(() => {
        return [...NODE_TYPE_BUTTONS].sort((a, b) => {
            const aPinned = pinnedTypes.includes(a.type);
            const bPinned = pinnedTypes.includes(b.type);
            if (aPinned === bPinned) return 0;
            return aPinned ? -1 : 1;
        });
    }, [pinnedTypes]);

    const remainingButtons = sortedButtons.filter((btn) => hiddenTypes.has(btn.type));

    return (
        <div className={cn('flex items-center gap-1 w-full min-w-0', className)}>
            {/* Left Scroll Button */}
            {scrollMode === 'buttons' && (
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0"
                    onClick={() => scroll('left')}
                >
                    <ChevronLeft className="w-4 h-4" />
                </Button>
            )}

            {/* Scroll Container */}
            <div
                ref={containerRef}
                onWheel={onWheel}
                className={cn(
                    'flex items-center gap-1.5 overflow-x-auto pb-1 w-full',
                    'transition-all duration-200',
                    (scrollMode !== 'native' || !showScrollbar) &&
                    '[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]',
                    scrollMode === 'dropdown' ? 'overflow-hidden' : ''
                )}
            >
                {sortedButtons.map((btn) => (
                    <NodeTypeButton
                        key={btn.type}
                        config={btn}
                        isPinned={pinnedTypes.includes(btn.type)}
                        onAddNode={onAddNode}
                        onTogglePin={togglePinnedNodeType}
                    />
                ))}

                {/* Workflow Link Button - After message buttons */}
                {onAddWorkflowLink && (
                    <>
                        <Separator orientation="vertical" className="h-6 mx-1 shrink-0" />
                        <WorkflowLinkButton onAddNode={onAddWorkflowLink} />
                    </>
                )}
            </div>

            {/* Right Scroll Button */}
            {scrollMode === 'buttons' && (
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0"
                    onClick={() => scroll('right')}
                >
                    <ChevronRight className="w-4 h-4" />
                </Button>
            )}

            {/* Dropdown "More" Button */}
            {scrollMode === 'dropdown' && (
                <NodeTypeDropdown
                    buttons={remainingButtons}
                    pinnedTypes={pinnedTypes}
                    onAddNode={onAddNode}
                    onTogglePin={togglePinnedNodeType}
                />
            )}
        </div>
    );
}
