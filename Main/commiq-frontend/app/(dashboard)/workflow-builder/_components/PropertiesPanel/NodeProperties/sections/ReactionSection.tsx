/**
 * Reaction Section Component
 * ==========================
 * Emoji and message ID inputs
 */

'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { SectionProps } from './sectionTypes';

export function ReactionSection({ node, onUpdate }: SectionProps) {
    const updateField = (field: string, value: string) => {
        onUpdate({
            extra_meta: {
                ...node.extra_meta,
                [field]: value,
            },
        });
    };

    return (
        <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Reaction
            </h4>
            <div className="space-y-1">
                <Label className="text-sm">Emoji *</Label>
                <Input
                    value={node.extra_meta?.emoji || ''}
                    onChange={(e) => updateField('emoji', e.target.value)}
                    placeholder="👍"
                    className="h-9"
                    maxLength={8}
                />
                <p className="text-xs text-muted-foreground">Single emoji to react with</p>
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Message ID *</Label>
                <Input
                    value={node.extra_meta?.message_id || ''}
                    onChange={(e) => updateField('message_id', e.target.value)}
                    placeholder="wamid.xxxxx"
                    className="h-9"
                />
                <p className="text-xs text-muted-foreground">ID of the message to react to</p>
            </div>
        </div>
    );
}
