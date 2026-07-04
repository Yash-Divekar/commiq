/**
 * Subtype Selector Component
 * ==========================
 * Interactive message subtype (reply/list/cta) selector
 */

'use client';

import { cn } from '@/lib/utils';
import { Reply, List, Phone } from 'lucide-react';
import type { InteractiveSubtype } from '../../../../_lib/types';

interface SubtypeSelectorProps {
    value: InteractiveSubtype;
    onChange: (subtype: InteractiveSubtype) => void;
}

const SUBTYPES = [
    { value: 'reply' as const, label: 'Reply Buttons', icon: Reply, max: '3 buttons' },
    { value: 'list' as const, label: 'List Menu', icon: List, max: '10 items' },
    { value: 'cta' as const, label: 'CTA URL', icon: Phone, max: '2 buttons' },
];

export function SubtypeSelector({ value, onChange }: SubtypeSelectorProps) {
    return (
        <div className="grid grid-cols-3 gap-2">
            {SUBTYPES.map(({ value: subtype, label, icon: Icon, max }) => (
                <button
                    key={subtype}
                    type="button"
                    onClick={() => onChange(subtype)}
                    className={cn(
                        'flex flex-col items-center gap-1 p-3 rounded-lg border transition-all',
                        value === subtype
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-muted hover:border-muted-foreground/30'
                    )}
                >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-medium">{label}</span>
                    <span className="text-[10px] text-muted-foreground">{max}</span>
                </button>
            ))}
        </div>
    );
}
