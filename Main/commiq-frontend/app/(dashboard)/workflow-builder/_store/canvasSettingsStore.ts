/**
 * Canvas Settings Store (Re-export Wrapper)
 * ==========================================
 * Backward compatibility - re-exports from modular canvasSettings/ directory
 */

export { useCanvasSettingsStore } from './canvasSettings/canvasSettingsStore';
export type {
    CanvasSettingsState,
    EdgeLineStyle,
    EdgePathType,
    NodeCornerRadius,
    NodeShadow,
    TriggerStyle,
    TriggerPanelDisplay,
    ToolbarScrollMode,
} from './canvasSettings/canvasSettings.types';
export * from './canvasSettings/canvasSettings.selectors';
