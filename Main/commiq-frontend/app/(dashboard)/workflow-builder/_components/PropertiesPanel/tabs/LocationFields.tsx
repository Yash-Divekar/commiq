/**
 * Location Fields Component
 * =========================
 * Form fields for location message type.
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

export interface LocationFieldsProps {
    node: WorkflowNode;
}

// ============================================================================
// Component
// ============================================================================

function LocationFieldsComponent({ node }: LocationFieldsProps) {
    const { updateNode } = useNodeStore();

    // Local state
    const [latitude, setLatitude] = useState(String(node.extra_meta?.latitude ?? ''));
    const [longitude, setLongitude] = useState(String(node.extra_meta?.longitude ?? ''));
    const [locationName, setLocationName] = useState(node.extra_meta?.name || '');
    const [locationAddress, setLocationAddress] = useState(node.extra_meta?.address || '');

    // Sync on node change
    useEffect(() => {
        setLatitude(String(node.extra_meta?.latitude ?? ''));
        setLongitude(String(node.extra_meta?.longitude ?? ''));
        setLocationName(node.extra_meta?.name || '');
        setLocationAddress(node.extra_meta?.address || '');
    }, [node.id]);

    const handleBlur = useCallback(() => {
        updateNode(node.id, {
            extra_meta: {
                latitude: parseFloat(latitude) || 0,
                longitude: parseFloat(longitude) || 0,
                name: locationName,
                address: locationAddress,
            },
        });
    }, [node.id, latitude, longitude, locationName, locationAddress, updateNode]);

    return (
        <div className="space-y-4">
            <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Location Details
            </Label>
            <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Latitude</Label>
                    <Input
                        value={latitude}
                        onChange={(e) => setLatitude(e.target.value)}
                        onBlur={handleBlur}
                        placeholder="e.g. 40.7128"
                        className="h-9"
                    />
                </div>
                <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Longitude</Label>
                    <Input
                        value={longitude}
                        onChange={(e) => setLongitude(e.target.value)}
                        onBlur={handleBlur}
                        placeholder="e.g. -74.0060"
                        className="h-9"
                    />
                </div>
            </div>
            <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Location Name</Label>
                <Input
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    onBlur={handleBlur}
                    placeholder="e.g. Empire State Building"
                    className="h-9"
                />
            </div>
            <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Address</Label>
                <Input
                    value={locationAddress}
                    onChange={(e) => setLocationAddress(e.target.value)}
                    onBlur={handleBlur}
                    placeholder="e.g. 350 5th Ave, New York, NY"
                    className="h-9"
                />
            </div>
        </div>
    );
}

export const LocationFields = memo(LocationFieldsComponent);
