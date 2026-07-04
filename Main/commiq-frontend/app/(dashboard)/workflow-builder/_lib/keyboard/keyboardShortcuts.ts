/**
 * Keyboard Shortcut Definitions
 * ==============================
 * Centralized keyboard shortcuts for the workflow builder.
 * Single source of truth - used across Canvas, Settings, Command Palette.
 */

export type ModifierKey = 'ctrl' | 'shift' | 'alt' | 'meta';
export type ShortcutAction =
    | 'undo'
    | 'redo'
    | 'save'
    | 'delete'
    | 'duplicate'
    | 'selectAll'
    | 'escape'
    | 'zoomIn'
    | 'zoomOut'
    | 'zoomReset'
    | 'fitView'
    | 'toggleGrid'
    | 'toggleMinimap'
    | 'toggleSettings'
    | 'search'
    | 'addNode'
    | 'help';

export interface KeyboardShortcut {
    action: ShortcutAction;
    key: string;
    modifiers: ModifierKey[];
    label: string;
    description: string;
}

/**
 * All keyboard shortcuts for the workflow builder
 */
export const KEYBOARD_SHORTCUTS: KeyboardShortcut[] = [
    // Edit operations
    { action: 'undo', key: 'z', modifiers: ['ctrl'], label: 'Ctrl+Z', description: 'Undo last action' },
    { action: 'redo', key: 'z', modifiers: ['ctrl', 'shift'], label: 'Ctrl+Shift+Z', description: 'Redo last action' },
    { action: 'save', key: 's', modifiers: ['ctrl'], label: 'Ctrl+S', description: 'Save workflow' },
    { action: 'delete', key: 'Delete', modifiers: [], label: 'Delete', description: 'Delete selected' },
    { action: 'duplicate', key: 'd', modifiers: ['ctrl'], label: 'Ctrl+D', description: 'Duplicate selected' },
    { action: 'selectAll', key: 'a', modifiers: ['ctrl'], label: 'Ctrl+A', description: 'Select all nodes' },
    { action: 'escape', key: 'Escape', modifiers: [], label: 'Esc', description: 'Cancel/deselect' },

    // Zoom operations
    { action: 'zoomIn', key: '=', modifiers: ['ctrl'], label: 'Ctrl++', description: 'Zoom in' },
    { action: 'zoomOut', key: '-', modifiers: ['ctrl'], label: 'Ctrl+-', description: 'Zoom out' },
    { action: 'zoomReset', key: '0', modifiers: ['ctrl'], label: 'Ctrl+0', description: 'Reset zoom' },
    { action: 'fitView', key: '1', modifiers: ['ctrl'], label: 'Ctrl+1', description: 'Fit view' },

    // View toggles
    { action: 'toggleGrid', key: 'g', modifiers: ['ctrl'], label: 'Ctrl+G', description: 'Toggle grid' },
    { action: 'toggleMinimap', key: 'm', modifiers: ['ctrl'], label: 'Ctrl+M', description: 'Toggle minimap' },
    { action: 'toggleSettings', key: ',', modifiers: ['ctrl'], label: 'Ctrl+,', description: 'Open settings' },

    // Search and add
    { action: 'search', key: 'k', modifiers: ['ctrl'], label: 'Ctrl+K', description: 'Open search' },
    { action: 'addNode', key: 'n', modifiers: ['ctrl'], label: 'Ctrl+N', description: 'Add new node' },
    { action: 'help', key: '?', modifiers: ['shift'], label: 'Shift+?', description: 'Show help' },
];

/**
 * Get shortcut by action
 */
export function getShortcut(action: ShortcutAction): KeyboardShortcut | undefined {
    return KEYBOARD_SHORTCUTS.find((s) => s.action === action);
}

/**
 * Get shortcut label by action
 */
export function getShortcutLabel(action: ShortcutAction): string {
    return getShortcut(action)?.label ?? '';
}

/**
 * Check if event matches a shortcut
 */
export function matchesShortcut(event: KeyboardEvent, shortcut: KeyboardShortcut): boolean {
    const key = event.key.toLowerCase();
    const shortcutKey = shortcut.key.toLowerCase();

    if (key !== shortcutKey) return false;

    const hasCtrl = shortcut.modifiers.includes('ctrl');
    const hasShift = shortcut.modifiers.includes('shift');
    const hasAlt = shortcut.modifiers.includes('alt');
    const hasMeta = shortcut.modifiers.includes('meta');

    return (
        event.ctrlKey === hasCtrl &&
        event.shiftKey === hasShift &&
        event.altKey === hasAlt &&
        event.metaKey === hasMeta
    );
}

/**
 * Find matching shortcut action for an event
 */
export function findMatchingAction(event: KeyboardEvent): ShortcutAction | null {
    const shortcut = KEYBOARD_SHORTCUTS.find((s) => matchesShortcut(event, s));
    return shortcut?.action ?? null;
}
