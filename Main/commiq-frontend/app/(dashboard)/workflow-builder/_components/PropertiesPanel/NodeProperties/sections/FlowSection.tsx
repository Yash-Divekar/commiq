/**
 * Flow Section Component
 * ======================
 * WhatsApp Flow configuration
 */

'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { SectionProps } from './sectionTypes';

export function FlowSection({ node, onUpdate }: SectionProps) {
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
                WhatsApp Flow
            </h4>
            <div className="space-y-1">
                <Label className="text-sm">Flow ID *</Label>
                <Input
                    value={node.extra_meta?.flow_id || ''}
                    onChange={(e) => updateField('flow_id', e.target.value)}
                    placeholder="123456789"
                    className="h-9"
                />
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Flow Action *</Label>
                <Select
                    value={node.extra_meta?.flow_action || 'navigate'}
                    onValueChange={(value) => updateField('flow_action', value)}
                >
                    <SelectTrigger className="h-9">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="navigate">Navigate</SelectItem>
                        <SelectItem value="data_exchange">Data Exchange</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Flow Token (Optional)</Label>
                <Input
                    value={node.extra_meta?.flow_token || ''}
                    onChange={(e) => updateField('flow_token', e.target.value)}
                    placeholder="Custom flow token"
                    className="h-9"
                />
            </div>
        </div>
    );
}
