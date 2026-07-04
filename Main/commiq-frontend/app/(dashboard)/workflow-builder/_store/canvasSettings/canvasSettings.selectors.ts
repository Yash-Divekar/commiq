/**
 * Canvas Settings Selectors
 * =========================
 * Selector hooks for canvas settings
 */

import { useCanvasSettingsStore } from './canvasSettingsStore';

// Canvas
export const useShowMinimap = () => useCanvasSettingsStore((s) => s.showMinimap);
export const useDefaultZoom = () => useCanvasSettingsStore((s) => s.defaultZoom);
export const useShowGrid = () => useCanvasSettingsStore((s) => s.showGrid);
export const useSnapToGrid = () => useCanvasSettingsStore((s) => s.snapToGrid);

// Triggers
export const useShowTriggers = () => useCanvasSettingsStore((s) => s.showTriggers);
export const useTriggerPosition = () => useCanvasSettingsStore((s) => s.triggerPosition);

// Layout
export const useLayoutDirection = () => useCanvasSettingsStore((s) => s.layoutDirection);
export const useNodeSpacing = () => useCanvasSettingsStore((s) => ({
    horizontal: s.nodeHorizontalSpacing,
    vertical: s.nodeVerticalSpacing,
}));

// Edges
export const useEdgeLineStyle = () => useCanvasSettingsStore((s) => s.edgeLineStyle);
export const useEdgeAnimated = () => useCanvasSettingsStore((s) => s.edgeAnimated);
export const useEdgePathType = () => useCanvasSettingsStore((s) => s.edgePathType);
export const useEdgeStrokeWidth = () => useCanvasSettingsStore((s) => s.edgeStrokeWidth);
export const useEdgeColor = () => useCanvasSettingsStore((s) => s.edgeColor);
export const useEdgeBorderRadius = () => useCanvasSettingsStore((s) => s.edgeBorderRadius);

// Nodes
export const useNodeCornerRadius = () => useCanvasSettingsStore((s) => s.nodeCornerRadius);
export const useNodeShadow = () => useCanvasSettingsStore((s) => s.nodeShadow);
export const useShowNodeBorder = () => useCanvasSettingsStore((s) => s.showNodeBorder);
export const useNodeWidth = () => useCanvasSettingsStore((s) => s.nodeWidth);
export const useInteractiveNodeView = () => useCanvasSettingsStore((s) => s.interactiveNodeView);

// Toolbar
export const useToolbarScrollMode = () => useCanvasSettingsStore((s) => s.toolbarScrollMode);
export const useShowToolbarScrollbar = () => useCanvasSettingsStore((s) => s.showToolbarScrollbar);
export const usePinnedNodeTypes = () => useCanvasSettingsStore((s) => s.pinnedNodeTypes);
