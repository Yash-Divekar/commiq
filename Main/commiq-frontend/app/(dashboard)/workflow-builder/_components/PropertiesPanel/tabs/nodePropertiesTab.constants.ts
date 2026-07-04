/**
 * Node Properties Tab Types
 * =========================
 * Type options and configuration for node properties.
 */

import type { MessageType, InteractiveSubtype } from '../../../_lib/types';

// ============================================================================
// Type Options
// ============================================================================

export const MESSAGE_TYPE_OPTIONS: { value: MessageType; label: string }[] = [
    { value: 'text', label: 'Text' },
    { value: 'image', label: 'Image' },
    { value: 'video', label: 'Video' },
    { value: 'document', label: 'Document' },
    { value: 'interactive', label: 'Interactive' },
    { value: 'location', label: 'Location' },
    { value: 'contact', label: 'Contact' },
    { value: 'audio', label: 'Audio' },
    { value: 'sticker', label: 'Sticker' },
    { value: 'reaction', label: 'Reaction' },
    { value: 'template', label: 'Template' },
    { value: 'flow', label: 'Flow' },
];

export const SUBTYPE_OPTIONS: { value: InteractiveSubtype; label: string }[] = [
    { value: 'reply', label: 'Quick Reply' },
    { value: 'list', label: 'List' },
    { value: 'cta', label: 'Call to Action' },
];
