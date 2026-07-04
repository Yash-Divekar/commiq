/**
 * Message Preview Component
 * =========================
 * WhatsApp-style message preview for the properties panel.
 */

'use client';

import { Image as ImageIcon, Video, FileText } from 'lucide-react';
import type { WorkflowNode, WorkflowAction } from '../../../../_lib/types';

// ============================================================================
// Props Interface
// ============================================================================

export interface MessagePreviewProps {
    node: WorkflowNode;
    actions: WorkflowAction[];
    bodyData: string;
    footerData: string;
}

// ============================================================================
// Component
// ============================================================================

export function MessagePreview({ node, actions, bodyData, footerData }: MessagePreviewProps) {
    return (
        <div className="flex justify-center py-4">
            <div className="w-[280px] bg-[#e5ddd5] dark:bg-[#0b141a] rounded-lg p-3">
                <div className="bg-white dark:bg-[#1f2c34] rounded-lg shadow-sm overflow-hidden max-w-[240px] ml-auto">
                    {/* Media Preview */}
                    {['image', 'video', 'document'].includes(node.type) && (
                        <div className="bg-muted h-28 flex items-center justify-center">
                            {node.type === 'image' && <ImageIcon className="w-8 h-8 text-muted-foreground" />}
                            {node.type === 'video' && <Video className="w-8 h-8 text-muted-foreground" />}
                            {node.type === 'document' && <FileText className="w-8 h-8 text-muted-foreground" />}
                        </div>
                    )}

                    {/* Body Text */}
                    <div className="px-3 py-2">
                        <p className="text-sm text-foreground whitespace-pre-wrap">
                            {bodyData || 'Your message here...'}
                        </p>
                    </div>

                    {/* Footer */}
                    {footerData && (
                        <div className="px-3 pb-2">
                            <p className="text-xs text-muted-foreground">{footerData}</p>
                        </div>
                    )}

                    {/* Interactive Actions */}
                    {node.type === 'interactive' && actions.length > 0 && (
                        <div className="border-t px-2 py-1.5 space-y-1">
                            {actions.map((action) => (
                                <div key={action.id} className="text-center py-1.5 text-sm text-blue-500 font-medium">
                                    {action.title || 'Button'}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Timestamp */}
                    <div className="px-3 pb-1.5 flex justify-end">
                        <span className="text-[10px] text-muted-foreground">
                            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
