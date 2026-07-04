/**
 * Message Type Constants
 * ======================
 * Centralized constants for all WhatsApp message types.
 * Icons, labels, and colors for consistent usage across components.
 */

import {
    MessageSquare,
    Image as ImageIcon,
    Video,
    FileText,
    Music,
    Smile,
    MousePointer,
    MapPin,
    Users,
    Heart,
    LayoutTemplate,
    GitBranch,
    type LucideIcon,
} from 'lucide-react';
import type { MessageType } from './types';

// ============================================================================
// Type Icons
// ============================================================================

export const MESSAGE_TYPE_ICONS: Record<MessageType, LucideIcon> = {
    text: MessageSquare,
    image: ImageIcon,
    video: Video,
    document: FileText,
    audio: Music,
    sticker: Smile,
    interactive: MousePointer,
    location: MapPin,
    contact: Users,
    reaction: Heart,
    template: LayoutTemplate,
    flow: GitBranch,
};

// ============================================================================
// Type Labels
// ============================================================================

export const MESSAGE_TYPE_LABELS: Record<MessageType, string> = {
    text: 'Text Message',
    image: 'Image Message',
    video: 'Video Message',
    document: 'Document Message',
    audio: 'Audio Message',
    sticker: 'Sticker Message',
    interactive: 'Interactive Message',
    location: 'Location Message',
    contact: 'Contact Message',
    reaction: 'Reaction Message',
    template: 'Template Message',
    flow: 'Flow Message',
};

// ============================================================================
// Type Colors
// ============================================================================

export const MESSAGE_TYPE_COLORS: Record<MessageType, {
    bg: string;
    text: string;
    border: string;
    gradient: string;
}> = {
    text: {
        bg: 'bg-blue-500/10',
        text: 'text-blue-500',
        border: 'border-blue-500/20',
        gradient: 'from-blue-500/20',
    },
    image: {
        bg: 'bg-emerald-500/10',
        text: 'text-emerald-500',
        border: 'border-emerald-500/20',
        gradient: 'from-emerald-500/20',
    },
    video: {
        bg: 'bg-purple-500/10',
        text: 'text-purple-500',
        border: 'border-purple-500/20',
        gradient: 'from-purple-500/20',
    },
    document: {
        bg: 'bg-amber-500/10',
        text: 'text-amber-600',
        border: 'border-amber-500/20',
        gradient: 'from-amber-500/20',
    },
    audio: {
        bg: 'bg-orange-500/10',
        text: 'text-orange-500',
        border: 'border-orange-500/20',
        gradient: 'from-orange-500/20',
    },
    sticker: {
        bg: 'bg-yellow-500/10',
        text: 'text-yellow-500',
        border: 'border-yellow-500/20',
        gradient: 'from-yellow-500/20',
    },
    interactive: {
        bg: 'bg-pink-500/10',
        text: 'text-pink-500',
        border: 'border-pink-500/20',
        gradient: 'from-pink-500/20',
    },
    location: {
        bg: 'bg-red-500/10',
        text: 'text-red-500',
        border: 'border-red-500/20',
        gradient: 'from-red-500/20',
    },
    contact: {
        bg: 'bg-cyan-500/10',
        text: 'text-cyan-500',
        border: 'border-cyan-500/20',
        gradient: 'from-cyan-500/20',
    },
    reaction: {
        bg: 'bg-rose-500/10',
        text: 'text-rose-500',
        border: 'border-rose-500/20',
        gradient: 'from-rose-500/20',
    },
    template: {
        bg: 'bg-indigo-500/10',
        text: 'text-indigo-500',
        border: 'border-indigo-500/20',
        gradient: 'from-indigo-500/20',
    },
    flow: {
        bg: 'bg-teal-500/10',
        text: 'text-teal-500',
        border: 'border-teal-500/20',
        gradient: 'from-teal-500/20',
    },
};

// ============================================================================
// Helper Functions
// ============================================================================

export function getMessageTypeIcon(type: MessageType): LucideIcon {
    return MESSAGE_TYPE_ICONS[type] || MessageSquare;
}

export function getMessageTypeLabel(type: MessageType): string {
    return MESSAGE_TYPE_LABELS[type] || 'Unknown Message';
}

export function getMessageTypeColors(type: MessageType) {
    return MESSAGE_TYPE_COLORS[type] || MESSAGE_TYPE_COLORS.text;
}
