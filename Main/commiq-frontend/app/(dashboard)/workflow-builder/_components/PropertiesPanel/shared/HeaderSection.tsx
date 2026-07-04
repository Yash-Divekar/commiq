/**
 * WhatsApp Workflow Builder - Header Section
 * ===========================================
 * Reusable header section using modular sub-components.
 */

'use client';

import { memo } from 'react';
import { Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { HeaderTypeSelector } from './HeaderTypeSelector';
import { MediaModeToggle } from './MediaModeToggle';
import { PreviewCheckbox } from './PreviewCheckbox';
import type { HeaderType, MessageType } from '../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

interface HeaderSectionProps {
    nodeType: MessageType;
    headerType: HeaderType | 'none';
    headerData: string;
    enablePreview?: boolean;
    mediaMode: 'link' | 'upload';
    fileName?: string;
    disabled?: boolean;
    onHeaderTypeChange: (type: string) => void;
    onHeaderDataChange: (data: string) => void;
    onHeaderDataBlur: () => void;
    onPreviewChange?: (checked: boolean) => void;
    onMediaModeChange?: (mode: 'link' | 'upload') => void;
    onFileNameChange?: (name: string) => void;
    onFileNameBlur?: () => void;
}

// ============================================================================
// Helpers
// ============================================================================

const getInputPlaceholder = (type: string) => {
    switch (type) {
        case 'text': return 'Enter header text...';
        case 'image': return 'Enter image URL...';
        case 'video': return 'Enter video URL...';
        case 'document': return 'Enter document URL...';
        default: return 'Enter URL...';
    }
};

// ============================================================================
// Component
// ============================================================================

function HeaderSectionComponent({
    nodeType,
    headerType,
    headerData,
    enablePreview = false,
    mediaMode,
    fileName = '',
    disabled = false,
    onHeaderTypeChange,
    onHeaderDataChange,
    onHeaderDataBlur,
    onPreviewChange,
    onMediaModeChange,
    onFileNameChange,
    onFileNameBlur,
}: HeaderSectionProps) {
    const isTextType = nodeType === 'text';
    const isMediaType = ['image', 'video', 'document'].includes(nodeType);
    const isInteractive = nodeType === 'interactive';
    const isDocument = nodeType === 'document';

    const effectiveHeaderType = isMediaType ? nodeType : (isTextType ? 'text' : headerType);
    const isHeaderTypeFixed = isTextType || isMediaType;
    const showMediaControls = isMediaType || (isInteractive && ['image', 'video', 'document'].includes(effectiveHeaderType));
    const showPreviewCheckbox = isTextType || (isInteractive && effectiveHeaderType === 'text');
    const showDocumentName = isDocument || (isInteractive && effectiveHeaderType === 'document');

    if (['location', 'contact'].includes(nodeType)) return null;

    return (
        <div className="space-y-2">
            <HeaderTypeSelector
                value={effectiveHeaderType as HeaderType | 'none'}
                disabled={isHeaderTypeFixed || disabled}
                onChange={onHeaderTypeChange}
            />

            {effectiveHeaderType !== 'none' && (
                <>
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Header details</span>
                        {showPreviewCheckbox && onPreviewChange && (
                            <PreviewCheckbox
                                checked={enablePreview}
                                disabled={disabled}
                                onChange={onPreviewChange}
                            />
                        )}
                        {showMediaControls && onMediaModeChange && (
                            <MediaModeToggle
                                mode={mediaMode}
                                disabled={disabled}
                                onChange={onMediaModeChange}
                            />
                        )}
                    </div>

                    {mediaMode === 'upload' && showMediaControls ? (
                        <div className="flex items-center justify-center h-16 border border-dashed rounded-md bg-muted/10 cursor-pointer hover:bg-muted/20 transition-colors">
                            <div className="text-center">
                                <Upload className="w-4 h-4 mx-auto text-muted-foreground mb-1" />
                                <span className="text-xs text-muted-foreground">Click to upload</span>
                            </div>
                        </div>
                    ) : (
                        <Input
                            value={headerData}
                            onChange={(e) => onHeaderDataChange(e.target.value)}
                            onBlur={onHeaderDataBlur}
                            placeholder={getInputPlaceholder(effectiveHeaderType)}
                            disabled={disabled}
                            className="h-8"
                        />
                    )}

                    {showDocumentName && (
                        <div className="flex items-center gap-2">
                            <Label className="text-xs text-muted-foreground whitespace-nowrap">
                                Document name
                            </Label>
                            <Input
                                value={fileName}
                                onChange={(e) => onFileNameChange?.(e.target.value)}
                                onBlur={onFileNameBlur}
                                placeholder="e.g. brochure.pdf"
                                disabled={disabled}
                                className="h-8 flex-1"
                            />
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export const HeaderSection = memo(HeaderSectionComponent);
