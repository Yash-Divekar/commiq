/**
 * Message Types
 * =============
 * WhatsApp Business API message type definitions
 */

export const MESSAGE_TYPES = [
    'text', 'image', 'video', 'document', 'audio', 'sticker',
    'interactive', 'location', 'contact', 'reaction', 'template', 'flow',
] as const;

export type MessageType = (typeof MESSAGE_TYPES)[number];

export const INTERACTIVE_SUBTYPES = ['reply', 'list', 'cta'] as const;
export type InteractiveSubtype = (typeof INTERACTIVE_SUBTYPES)[number];

export const HEADER_TYPES = ['none', 'text', 'image', 'video', 'document', 'audio'] as const;
export type HeaderType = (typeof HEADER_TYPES)[number];

export const NODE_STATUS = ['valid', 'invalid', 'isolated', 'validating'] as const;
export type NodeStatus = (typeof NODE_STATUS)[number];
