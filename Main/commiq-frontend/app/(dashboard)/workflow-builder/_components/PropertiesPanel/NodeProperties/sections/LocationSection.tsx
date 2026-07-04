/**
 * Location Section Component
 * ==========================
 * Lat/lng and optional name/address inputs
 */

'use client';

import { useState, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { SectionProps } from './sectionTypes';

export function LocationSection({ node, onUpdate }: SectionProps) {
    const [latitude, setLatitude] = useState(String(node.extra_meta?.latitude || ''));
    const [longitude, setLongitude] = useState(String(node.extra_meta?.longitude || ''));
    const [name, setName] = useState(node.extra_meta?.name || '');
    const [address, setAddress] = useState(node.extra_meta?.address || '');

    useEffect(() => {
        setLatitude(String(node.extra_meta?.latitude || ''));
        setLongitude(String(node.extra_meta?.longitude || ''));
        setName(node.extra_meta?.name || '');
        setAddress(node.extra_meta?.address || '');
    }, [node.id, node.extra_meta]);

    const handleBlur = () => {
        onUpdate({
            extra_meta: {
                ...node.extra_meta,
                latitude: parseFloat(latitude) || 0,
                longitude: parseFloat(longitude) || 0,
                name,
                address,
            },
        });
    };

    return (
        <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Location
            </h4>
            <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                    <Label className="text-sm">Latitude *</Label>
                    <Input
                        type="number"
                        value={latitude}
                        onChange={(e) => setLatitude(e.target.value)}
                        onBlur={handleBlur}
                        placeholder="0.000000"
                        step="any"
                        className="h-9"
                    />
                </div>
                <div className="space-y-1">
                    <Label className="text-sm">Longitude *</Label>
                    <Input
                        type="number"
                        value={longitude}
                        onChange={(e) => setLongitude(e.target.value)}
                        onBlur={handleBlur}
                        placeholder="0.000000"
                        step="any"
                        className="h-9"
                    />
                </div>
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Name (Optional)</Label>
                <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={handleBlur}
                    placeholder="Business name"
                    className="h-9"
                />
            </div>
            <div className="space-y-1">
                <Label className="text-sm">Address (Optional)</Label>
                <Input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    onBlur={handleBlur}
                    placeholder="Full address"
                    className="h-9"
                />
            </div>
        </div>
    );
}
