/**
 * Enhanced Save Button - With Sonner Toast
 * =========================================
 * Dropdown with save/publish options
 */

'use client';

import { Save, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { useSaveWorkflow } from '../../../../_hooks/useSaveWorkflow';

export function SaveButton() {
    const { isSaving, saveWorkflow, publishWorkflow } = useSaveWorkflow();

    const handleSave = () => {
        saveWorkflow({ showToast: true, validateBeforeSave: true });
    };

    const handlePublish = () => {
        publishWorkflow();
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    size="sm"
                    disabled={isSaving}
                    className={cn(
                        'gap-1.5 font-medium bg-green-600 hover:bg-green-700 text-white border-0',
                        isSaving && 'opacity-70'
                    )}
                >
                    {isSaving ? (
                        <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="h-3.5 w-3.5" />
                            Save
                        </>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                    onClick={handleSave}
                    disabled={isSaving}
                    className="gap-2 cursor-pointer"
                >
                    <Save className="h-4 w-4" />
                    <div className="flex flex-col">
                        <span className="font-medium">Save as Draft</span>
                        <span className="text-xs text-muted-foreground">
                            Save without activating
                        </span>
                    </div>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onClick={handlePublish}
                    disabled={isSaving}
                    className="gap-2 cursor-pointer"
                >
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <div className="flex flex-col">
                        <span className="font-medium">Save & Publish</span>
                        <span className="text-xs text-muted-foreground">
                            Activate workflow immediately
                        </span>
                    </div>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
