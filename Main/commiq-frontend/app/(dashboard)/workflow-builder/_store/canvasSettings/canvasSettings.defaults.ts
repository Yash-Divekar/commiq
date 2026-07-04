/**
 * Canvas Settings Defaults
 * ========================
 * Default values for canvas settings
 */

import type { CanvasSettingsState } from './canvasSettings.types';

export const DEFAULT_CANVAS_SETTINGS: CanvasSettingsState = {
    // Canvas
    showMinimap: true,
    defaultZoom: 100,
    showGrid: true,
    snapToGrid: false,
    gridSize: 20,
    // Toolbar
    toolbarScrollMode: 'native',
    showToolbarScrollbar: false,
    pinnedNodeTypes: [],
    // Triggers
    showTriggers: true,
    triggerPosition: 'left',
    triggerStyle: 'chip',
    triggerSpacing: 70,
    triggerPanelDisplay: 'chips',
    // Node View
    interactiveNodeView: 'expanded',
    // Layout
    layoutDirection: 'right',
    nodeHorizontalSpacing: 350,
    nodeVerticalSpacing: 150,
    // Edges
    edgeLineStyle: 'solid',
    edgeAnimated: false,
    edgePathType: 'smoothstep',
    edgeStrokeWidth: 2,
    edgeColor: '#64748b',
    edgeBorderRadius: 4,
    // Nodes
    nodeCornerRadius: 'lg',
    nodeShadow: 'sm',
    showNodeBorder: true,
    nodeWidth: 280,
    preventNodeOverlap: true,
    nodeOverlapPadding: 20,
    // Duplicate
    allowDuplicateErrorNodes: false,
    preserveButtonsOnDuplicate: true,
    allowMultiSelectDuplicate: true,
    allowDuplicateCascade: true,
    // Stats
    showMessagesCount: true,
    showActionsCount: true,
    showErrorsCount: true,
    showUnlinkedCount: true,
    showBranchesCount: true,
    showTriggersCount: true,
};
