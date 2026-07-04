/**
 * Workflow Settings Bar - Constants
 * ==================================
 * Icons and colors configuration for workflow customization.
 */

import {
    Bot, MessageSquare, Zap, Brain, Sparkles, Rocket, Target,
    Heart, Star, Crown, Flame, Leaf, Users, Globe, Bell, Lightbulb,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export interface IconConfig {
    id: string;
    icon: LucideIcon;
}

export interface ColorConfig {
    id: string;
    value: string;
}

// ============================================================================
// Icon Options (16 most useful icons)
// ============================================================================

export const WORKFLOW_ICONS: IconConfig[] = [
    { id: 'bot', icon: Bot },
    { id: 'message', icon: MessageSquare },
    { id: 'zap', icon: Zap },
    { id: 'brain', icon: Brain },
    { id: 'sparkles', icon: Sparkles },
    { id: 'rocket', icon: Rocket },
    { id: 'target', icon: Target },
    { id: 'heart', icon: Heart },
    { id: 'star', icon: Star },
    { id: 'crown', icon: Crown },
    { id: 'flame', icon: Flame },
    { id: 'leaf', icon: Leaf },
    { id: 'users', icon: Users },
    { id: 'globe', icon: Globe },
    { id: 'bell', icon: Bell },
    { id: 'lightbulb', icon: Lightbulb },
    { id: 'bot2', icon: Bot },
    { id: 'zap2', icon: Zap },
    { id: 'star2', icon: Star },
    { id: 'heart2', icon: Heart },
    { id: 'flame2', icon: Flame },
    { id: 'rocket2', icon: Rocket },
    { id: 'crown2', icon: Crown },
    { id: 'sparkles2', icon: Sparkles },
];

// ============================================================================
// Color Palette (8 primary colors)
// ============================================================================

export const WORKFLOW_COLORS: ColorConfig[] = [
    { id: 'blue', value: '#3b82f6' },
    { id: 'green', value: '#22c55e' },
    { id: 'purple', value: '#a855f7' },
    { id: 'pink', value: '#ec4899' },
    { id: 'orange', value: '#f97316' },
    { id: 'red', value: '#ef4444' },
    { id: 'teal', value: '#14b8a6' },
    { id: 'indigo', value: '#6366f1' },
];

// ============================================================================
// Utilities
// ============================================================================

export const getIconById = (id: string): LucideIcon => {
    return WORKFLOW_ICONS.find((i) => i.id === id)?.icon || Bot;
};
