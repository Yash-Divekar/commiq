/**
 * Spacing Settings Component
 * ==========================
 * Accordion content for horizontal/vertical spacing settings.
 */

'use client';

import { memo } from 'react';
import { Settings2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { getSpacingValue, getSpacingLevel } from './autoLayout.constants';

// ============================================================================
// Props Interface
// ============================================================================

export interface SpacingSettingsProps {
    horizontalSpacing: number;
    verticalSpacing: number;
    onHorizontalChange: (value: number) => void;
    onVerticalChange: (value: number) => void;
}

// ============================================================================
// Component
// ============================================================================

function SpacingSettingsComponent({
    horizontalSpacing,
    verticalSpacing,
    onHorizontalChange,
    onVerticalChange,
}: SpacingSettingsProps) {
    const hLevel = getSpacingLevel(horizontalSpacing, 'horizontal');
    const vLevel = getSpacingLevel(verticalSpacing, 'vertical');

    return (
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="spacing" className="border-0">
                <AccordionTrigger className="py-2 text-xs hover:no-underline">
                    <div className="flex items-center gap-2">
                        <Settings2 className="w-3.5 h-3.5" />
                        Spacing Settings
                    </div>
                </AccordionTrigger>
                <AccordionContent className="pt-2 space-y-3">
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                            <span>Horizontal</span>
                            <span className="text-muted-foreground">Level {hLevel}</span>
                        </div>
                        <Slider
                            value={[hLevel]}
                            onValueChange={([v]) => onHorizontalChange(getSpacingValue(v, 'horizontal'))}
                            min={1}
                            max={10}
                            step={1}
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                            <span>Vertical</span>
                            <span className="text-muted-foreground">Level {vLevel}</span>
                        </div>
                        <Slider
                            value={[vLevel]}
                            onValueChange={([v]) => onVerticalChange(getSpacingValue(v, 'vertical'))}
                            min={1}
                            max={10}
                            step={1}
                        />
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}

export const SpacingSettings = memo(SpacingSettingsComponent);
