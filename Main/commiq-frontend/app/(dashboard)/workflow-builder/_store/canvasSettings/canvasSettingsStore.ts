/**
 * Canvas Settings Store
 * =====================
 * Main Zustand store for canvas settings with localStorage persistence
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MessageType } from '../../_lib/types';
import type { CanvasSettingsState, EdgeLineStyle, EdgePathType, NodeCornerRadius, NodeShadow, TriggerStyle, TriggerPanelDisplay, ToolbarScrollMode } from './canvasSettings.types';
import { DEFAULT_CANVAS_SETTINGS } from './canvasSettings.defaults';

interface CanvasSettingsActions {
    // Canvas
    setShowMinimap: (show: boolean) => void;
    toggleMinimap: () => void;
    setDefaultZoom: (zoom: number) => void;
    setShowGrid: (show: boolean) => void;
    setSnapToGrid: (snap: boolean) => void;
    setGridSize: (size: number) => void;
    // Toolbar
    setToolbarScrollMode: (mode: ToolbarScrollMode) => void;
    setShowToolbarScrollbar: (show: boolean) => void;
    togglePinnedNodeType: (type: MessageType) => void;
    setPinnedNodeTypes: (types: MessageType[]) => void;
    // Triggers
    setShowTriggers: (show: boolean) => void;
    setTriggerPosition: (position: 'left' | 'top') => void;
    setTriggerStyle: (style: TriggerStyle) => void;
    setTriggerSpacing: (spacing: number) => void;
    setTriggerPanelDisplay: (display: TriggerPanelDisplay) => void;
    // Layout
    setLayoutDirection: (direction: 'right' | 'down' | 'left' | 'up') => void;
    setNodeHorizontalSpacing: (spacing: number) => void;
    setNodeVerticalSpacing: (spacing: number) => void;
    // Edges
    setEdgeLineStyle: (style: EdgeLineStyle) => void;
    setEdgeAnimated: (animated: boolean) => void;
    setEdgePathType: (type: EdgePathType) => void;
    setEdgeStrokeWidth: (width: number) => void;
    setEdgeColor: (color: string) => void;
    setEdgeBorderRadius: (radius: number) => void;
    // Nodes
    setNodeCornerRadius: (radius: NodeCornerRadius) => void;
    setNodeShadow: (shadow: NodeShadow) => void;
    setShowNodeBorder: (show: boolean) => void;
    setNodeWidth: (width: number) => void;
    setPreventNodeOverlap: (prevent: boolean) => void;
    setNodeOverlapPadding: (padding: number) => void;
    setInteractiveNodeView: (view: 'expanded' | 'compact' | 'minimal') => void;
    // Duplicate
    setAllowDuplicateErrorNodes: (allow: boolean) => void;
    setPreserveButtonsOnDuplicate: (preserve: boolean) => void;
    setAllowMultiSelectDuplicate: (allow: boolean) => void;
    setAllowDuplicateCascade: (allow: boolean) => void;
    // Stats
    setShowMessagesCount: (show: boolean) => void;
    setShowActionsCount: (show: boolean) => void;
    setShowErrorsCount: (show: boolean) => void;
    setShowUnlinkedCount: (show: boolean) => void;
    setShowBranchesCount: (show: boolean) => void;
    setShowTriggersCount: (show: boolean) => void;
}

export const useCanvasSettingsStore = create<CanvasSettingsState & CanvasSettingsActions>()(
    persist(
        (set) => ({
            ...DEFAULT_CANVAS_SETTINGS,

            // Canvas
            setShowMinimap: (show) => set({ showMinimap: show }),
            toggleMinimap: () => set((s) => ({ showMinimap: !s.showMinimap })),
            setDefaultZoom: (zoom) => set({ defaultZoom: zoom }),
            setShowGrid: (show) => set({ showGrid: show }),
            setSnapToGrid: (snap) => set({ snapToGrid: snap }),
            setGridSize: (size) => set({ gridSize: size }),

            // Toolbar
            setToolbarScrollMode: (mode) => set({ toolbarScrollMode: mode }),
            setShowToolbarScrollbar: (show) => set({ showToolbarScrollbar: show }),
            togglePinnedNodeType: (type) => set((s) => {
                const pinned = new Set(s.pinnedNodeTypes);
                pinned.has(type) ? pinned.delete(type) : pinned.add(type);
                return { pinnedNodeTypes: Array.from(pinned) };
            }),
            setPinnedNodeTypes: (types) => set({ pinnedNodeTypes: types }),

            // Triggers
            setShowTriggers: (show) => set({ showTriggers: show }),
            setTriggerPosition: (position) => set({ triggerPosition: position }),
            setTriggerStyle: (style) => set({ triggerStyle: style }),
            setTriggerSpacing: (spacing) => set({ triggerSpacing: spacing }),
            setTriggerPanelDisplay: (display) => set({ triggerPanelDisplay: display }),

            // Layout
            setLayoutDirection: (direction) => set({ layoutDirection: direction }),
            setNodeHorizontalSpacing: (spacing) => set({ nodeHorizontalSpacing: spacing }),
            setNodeVerticalSpacing: (spacing) => set({ nodeVerticalSpacing: spacing }),

            // Edges
            setEdgeLineStyle: (style) => set({ edgeLineStyle: style }),
            setEdgeAnimated: (animated) => set({ edgeAnimated: animated }),
            setEdgePathType: (type) => set({ edgePathType: type }),
            setEdgeStrokeWidth: (width) => set({ edgeStrokeWidth: width }),
            setEdgeColor: (color) => set({ edgeColor: color }),
            setEdgeBorderRadius: (radius) => set({ edgeBorderRadius: radius }),

            // Nodes
            setNodeCornerRadius: (radius) => set({ nodeCornerRadius: radius }),
            setNodeShadow: (shadow) => set({ nodeShadow: shadow }),
            setShowNodeBorder: (show) => set({ showNodeBorder: show }),
            setNodeWidth: (width) => set({ nodeWidth: width }),
            setPreventNodeOverlap: (prevent) => set({ preventNodeOverlap: prevent }),
            setNodeOverlapPadding: (padding) => set({ nodeOverlapPadding: padding }),
            setInteractiveNodeView: (view) => set({ interactiveNodeView: view }),

            // Duplicate
            setAllowDuplicateErrorNodes: (allow) => set({ allowDuplicateErrorNodes: allow }),
            setPreserveButtonsOnDuplicate: (preserve) => set({ preserveButtonsOnDuplicate: preserve }),
            setAllowMultiSelectDuplicate: (allow) => set({ allowMultiSelectDuplicate: allow }),
            setAllowDuplicateCascade: (allow) => set({ allowDuplicateCascade: allow }),

            // Stats
            setShowMessagesCount: (show) => set({ showMessagesCount: show }),
            setShowActionsCount: (show) => set({ showActionsCount: show }),
            setShowErrorsCount: (show) => set({ showErrorsCount: show }),
            setShowUnlinkedCount: (show) => set({ showUnlinkedCount: show }),
            setShowBranchesCount: (show) => set({ showBranchesCount: show }),
            setShowTriggersCount: (show) => set({ showTriggersCount: show }),
        }),
        { name: 'workflow-canvas-settings' }
    )
);
