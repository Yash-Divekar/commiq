/**
 * Contact Section Component
 * =========================
 * Contact name, phone, email, and organization inputs
 */

'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { SectionProps } from './sectionTypes';

export function ContactSection({ node, onUpdate }: SectionProps) {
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
                Contact
            </h4>
            <div className="space-y-1">
                <Label className="text-sm">Contact Name *</Label>
                <Input
                    value={node.extra_meta?.contact_name || ''}
                    onChange={(e) => updateField('contact_name', e.target.value)}
                    placeholder="John Doe"
                    className="h-9"
                />
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Phone Number *</Label>
                <Input
                    value={node.extra_meta?.phone_number || ''}
                    onChange={(e) => updateField('phone_number', e.target.value)}
                    placeholder="+1234567890"
                    className="h-9"
                />
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Email (Optional)</Label>
                <Input
                    value={node.extra_meta?.email || ''}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="john@example.com"
                    className="h-9"
                />
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Organization (Optional)</Label>
                <Input
                    value={node.extra_meta?.organization || ''}
                    onChange={(e) => updateField('organization', e.target.value)}
                    placeholder="Company Name"
                    className="h-9"
                />
            </div>
        </div>
    );
}
