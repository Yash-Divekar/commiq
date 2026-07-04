/**
 * Canvas Settings Types
 * =====================
 * Type definitions for canvas settings store
 */

import type { MessageType } from '../../_lib/types';

export type EdgeLineStyle = 'solid' | 'dashed' | 'dotted';
export type EdgeAnimated = boolean;
export type EdgePathType = 'bezier' | 'step' | 'smoothstep' | 'straight';
export type NodeCornerRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type NodeShadow = 'none' | 'sm' | 'md' | 'lg';
export type TriggerStyle = 'chip' | 'badge';
export type TriggerPanelDisplay = 'chips' | 'grouped';
export type ToolbarScrollMode = 'native' | 'buttons' | 'dropdown';

export interface CanvasSettingsState {
    // Canvas
    showMinimap: boolean;
    defaultZoom: number;
    showGrid: boolean;
    snapToGrid: boolean;
    gridSize: number;
    // Toolbar
    toolbarScrollMode: ToolbarScrollMode;
    showToolbarScrollbar: boolean;
    pinnedNodeTypes: MessageType[];
    // Triggers
    showTriggers: boolean;
    triggerPosition: 'left' | 'top';
    triggerStyle: TriggerStyle;
    triggerSpacing: number;
    triggerPanelDisplay: TriggerPanelDisplay;
    // Node View
    interactiveNodeView: 'expanded' | 'compact' | 'minimal';
    // Layout
    layoutDirection: 'right' | 'down' | 'left' | 'up';
    nodeHorizontalSpacing: number;
    nodeVerticalSpacing: number;
    // Edges
    edgeLineStyle: EdgeLineStyle;
    edgeAnimated: EdgeAnimated;
    edgePathType: EdgePathType;
    edgeStrokeWidth: number;
    edgeColor: string;
    edgeBorderRadius: number;
    // Nodes
    nodeCornerRadius: NodeCornerRadius;
    nodeShadow: NodeShadow;
    showNodeBorder: boolean;
    nodeWidth: number;
    preventNodeOverlap: boolean;
    nodeOverlapPadding: number;
    // Duplicate
    allowDuplicateErrorNodes: boolean;
    preserveButtonsOnDuplicate: boolean;
    allowMultiSelectDuplicate: boolean;
    allowDuplicateCascade: boolean;
    // Stats
    showMessagesCount: boolean;
    showActionsCount: boolean;
    showErrorsCount: boolean;
    showUnlinkedCount: boolean;
    showBranchesCount: boolean;
    showTriggersCount: boolean;
}
