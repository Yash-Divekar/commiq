/**
 * Card Layout Config
 * ==================
 * Configurable settings for workflow card sizing
 */

// ============================================================================
// WIDTH CONFIGURATION
// ============================================================================

export const CARD_WIDTH_CONFIG = {
    // Minimum card width
    minWidth: 320,
    // Maximum card width (upper bound)
    maxWidth: 600,
    // Base width for simple workflows
    baseWidth: 340,
    // Additional width per tree depth level
    widthPerLevel: 25,
    // Flex grow factor per depth category
    flexGrow: {
        small: 1,    // depth 1-3: smallest flex
        medium: 1.3, // depth 4-6: medium flex
        large: 1.6,  // depth 7+: largest flex (wider cards)
    },
} as const;

// ============================================================================
// SPACING & TYPOGRAPHY
// ============================================================================

export const CARD_COMPACT_CONFIG = {
    // Header
    headerPaddingY: 8,
    headerPaddingX: 12,
    titleFontSize: 14,
    descFontSize: 11,

    // Preview
    previewHeight: 90,
    previewPadding: 8,

    // Footer
    footerPaddingY: 8,
    footerPaddingX: 12,

    // Triggers
    triggerBadgeMax: 5,  // Show 5 badges before +N
    badgeFontSize: 10,
    badgePaddingX: 6,
    badgePaddingY: 2,

    // Buttons
    buttonHeight: 26,
    iconSize: 14,
} as const;

// ============================================================================
// GRID CONFIGURATION
// ============================================================================

export const GRID_CONFIG = {
    gap: 16,
    rowGap: 16,
    padding: 20,
} as const;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

export function calculateCardWidth(treeDepth?: number): number {
    const depth = treeDepth ?? 3;
    const { baseWidth, widthPerLevel, minWidth, maxWidth } = CARD_WIDTH_CONFIG;
    const calculated = baseWidth + (depth - 1) * widthPerLevel;
    return Math.min(Math.max(calculated, minWidth), maxWidth);
}

export function getDepthCategory(treeDepth?: number): 'small' | 'medium' | 'large' {
    const depth = treeDepth ?? 3;
    if (depth <= 3) return 'small';
    if (depth <= 6) return 'medium';
    return 'large';
}

export function getFlexGrow(treeDepth?: number): number {
    const category = getDepthCategory(treeDepth);
    return CARD_WIDTH_CONFIG.flexGrow[category];
}
