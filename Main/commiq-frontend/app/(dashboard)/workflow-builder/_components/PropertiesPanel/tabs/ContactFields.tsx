/**
 * Contact Fields Component
 * ========================
 * Form fields for contact message type.
 */

'use client';

import { memo, useState, useCallback, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { WorkflowNode } from '../../../_lib/types';
import { useNodeStore } from '../../../_store/nodeStore';

// ============================================================================
// Props Interface
// ============================================================================

export interface ContactFieldsProps {
    node: WorkflowNode;
}

// ============================================================================
// Component
// ============================================================================

function ContactFieldsComponent({ node }: ContactFieldsProps) {
    const { updateNode } = useNodeStore();

    // Local state
    const [contactName, setContactName] = useState(node.extra_meta?.contact_name || '');
    const [contactPhone, setContactPhone] = useState(node.extra_meta?.phone_number || '');

    // Sync on node change
    useEffect(() => {
        setContactName(node.extra_meta?.contact_name || '');
        setContactPhone(node.extra_meta?.phone_number || '');
    }, [node.id]);

    const handleBlur = useCallback(() => {
        updateNode(node.id, {
            extra_meta: {
                contact_name: contactName,
                phone_number: contactPhone,
            },
        });
    }, [node.id, contactName, contactPhone, updateNode]);

    return (
        <div className="space-y-4">
            <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Contact Details
            </Label>
            <div className="space-y-3">
                <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Contact Name</Label>
                    <Input
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        onBlur={handleBlur}
                        placeholder="e.g. John Doe"
                        className="h-9"
                    />
                </div>
                <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Phone Number</Label>
                    <Input
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        onBlur={handleBlur}
                        placeholder="e.g. +1234567890"
                        className="h-9"
                    />
                </div>
            </div>
        </div>
    );
}

export const ContactFields = memo(ContactFieldsComponent);
