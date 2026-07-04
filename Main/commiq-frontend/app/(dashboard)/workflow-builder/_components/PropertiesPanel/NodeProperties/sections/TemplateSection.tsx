/**
 * Template Section Component
 * ==========================
 * Template name and language code inputs
 */

'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { SectionProps } from './sectionTypes';

export function TemplateSection({ node, onUpdate }: SectionProps) {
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
                Template
            </h4>
            <div className="space-y-1">
                <Label className="text-sm">Template Name *</Label>
                <Input
                    value={node.extra_meta?.template_name || ''}
                    onChange={(e) => updateField('template_name', e.target.value)}
                    placeholder="my_template_name"
                    className="h-9"
                />
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Language Code *</Label>
                <Input
                    value={node.extra_meta?.language_code || ''}
                    onChange={(e) => updateField('language_code', e.target.value)}
                    placeholder="en_US"
                    className="h-9"
                />
                <p className="text-xs text-muted-foreground">e.g., en_US, es_ES, pt_BR</p>
            </div>
            <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground">
                    Template components and parameters can be configured after creating the message.
                    Ensure the template is approved in your Meta Business account.
                </p>
            </div>
        </div>
    );
}
