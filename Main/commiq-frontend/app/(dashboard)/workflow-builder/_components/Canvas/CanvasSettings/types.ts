/**
 * Canvas Settings - Types
 * =======================
 * Shared type definitions for canvas settings components.
 */

import type { CanvasSettingsState, CanvasSettingsActions } from '../../../_store/canvasSettingsStore';

export interface SectionProps {
    settings: CanvasSettingsState & CanvasSettingsActions;
}
