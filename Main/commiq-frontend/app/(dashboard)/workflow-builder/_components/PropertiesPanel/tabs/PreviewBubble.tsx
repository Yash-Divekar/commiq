/**
 * Preview Bubble Component
 * ========================
 * WhatsApp-style message bubble for preview.
 */

'use client';

import { memo } from 'react';
import {
    Image as ImageIcon,
    Video,
    FileText,
    MapPin,
    User,
    CheckCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { WorkflowNode, WorkflowAction } from '../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

export interface PreviewBubbleProps {
    node: WorkflowNode;
    actions: WorkflowAction[];
}

// ============================================================================
// Component
// ============================================================================

function PreviewBubbleComponent({ node, actions }: PreviewBubbleProps) {
    const bodyData = node.body_data || '';
    const footerData = node.footer_data || '';
    const headerData = node.header_data || '';
    const isMedia = ['image', 'video', 'document'].includes(node.type);

    return (
        <div className="bg-white dark:bg-[#1f2c34] rounded-lg shadow-sm overflow-hidden max-w-[260px]">
            {/* Media Preview */}
            {isMedia && (
                <div className="bg-muted/50 h-32 flex items-center justify-center relative">
                    {node.type === 'image' && <ImageIcon className="w-10 h-10 text-muted-foreground/50" />}
                    {node.type === 'video' && (
                        <>
                            <Video className="w-10 h-10 text-muted-foreground/50" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
                                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[14px] border-l-white border-b-8 border-b-transparent ml-1" />
                                </div>
                            </div>
                        </>
                    )}
                    {node.type === 'document' && (
                        <div className="text-center">
                            <FileText className="w-10 h-10 text-muted-foreground/50 mx-auto" />
                            {node.extra_meta?.filename && (
                                <p className="text-xs text-muted-foreground mt-2 px-4 truncate">
                                    {node.extra_meta.filename}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Header Text */}
            {node.header_type === 'text' && headerData && (
                <div className="px-3 pt-2">
                    <p className="text-sm font-semibold text-foreground">{headerData}</p>
                </div>
            )}

            {/* Body Text */}
            <div className="px-3 py-2">
                <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {bodyData || 'Your message here...'}
                </p>
            </div>

            {/* Footer */}
            {footerData && (
                <div className="px-3 pb-2">
                    <p className="text-xs text-muted-foreground">{footerData}</p>
                </div>
            )}

            {/* Location Preview */}
            {node.type === 'location' && (
                <div className="px-3 pb-2 flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs">{node.extra_meta?.name || 'Location'}</span>
                </div>
            )}

            {/* Contact Preview */}
            {node.type === 'contact' && (
                <div className="px-3 pb-2 flex items-center gap-2 text-muted-foreground">
                    <User className="w-4 h-4" />
                    <span className="text-xs">{node.extra_meta?.contact_name || 'Contact'}</span>
                </div>
            )}

            {/* Interactive Buttons */}
            {node.type === 'interactive' && actions.length > 0 && (
                <div className="border-t border-border/50">
                    {actions.map((action, idx) => (
                        <div
                            key={action.id}
                            className={cn(
                                "text-center py-2.5 text-sm text-blue-500 font-medium",
                                idx !== actions.length - 1 && "border-b border-border/50"
                            )}
                        >
                            {action.title || `Button ${idx + 1}`}
                        </div>
                    ))}
                </div>
            )}

            {/* Timestamp and Read Receipt */}
            <div className="px-3 pb-1.5 flex items-center justify-end gap-1">
                <span className="text-[10px] text-muted-foreground">
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
            </div>
        </div>
    );
}

export const PreviewBubble = memo(PreviewBubbleComponent);
