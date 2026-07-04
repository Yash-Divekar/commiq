/**
 * Message Node Body
 * =================
 * Body content and media preview section
 */

'use client';

import { memo } from 'react';
import { Image as ImageIcon, Video, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FlowNodeData } from '../../../_lib/types';
import { NODE_LAYOUT } from '../../../_lib/constants';

interface MessageNodeBodyProps {
    data: FlowNodeData;
}

function MessageNodeBodyComponent({ data }: MessageNodeBodyProps) {
    const showMediaPreview = ['image', 'video', 'document'].includes(data.header_type ?? '');

    return (
        <>
            {/* Media Preview */}
            {showMediaPreview && (
                <div
                    className={cn(
                        'flex items-center justify-center border-b',
                        'bg-gradient-to-br from-muted to-muted/50'
                    )}
                    style={{ height: NODE_LAYOUT.mediaPreviewHeight }}
                >
                    {data.header_type === 'image' && <ImageIcon className="w-8 h-8 text-muted-foreground/50" />}
                    {data.header_type === 'video' && <Video className="w-8 h-8 text-muted-foreground/50" />}
                    {data.header_type === 'document' && <FileText className="w-8 h-8 text-muted-foreground/50" />}
                </div>
            )}

            {/* Body Content Placeholder */}
            <div className="px-4 py-3 space-y-2" style={{ minHeight: NODE_LAYOUT.bodyHeight }}>
                <div className="space-y-1.5">
                    <div className="h-2 bg-muted rounded-full w-full" />
                    <div className="h-2 bg-muted rounded-full w-4/5" />
                    {data.body_data && <div className="h-2 bg-muted rounded-full w-3/5" />}
                </div>
            </div>
        </>
    );
}

export const MessageNodeBody = memo(MessageNodeBodyComponent);
