/**
 * Start Node Selector Component
 * ==============================
 * Allows user to mark a node as the start node for all triggers
 */

'use client';

import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { useMetadataStore } from '../../../_store/metadataStore';
import { cn } from '@/lib/utils';

interface StartNodeButtonProps {
    nodeId: string;
    className?: string;
}

export function StartNodeButton({ nodeId, className }: StartNodeButtonProps) {
    const { metadata, setMetadata } = useMetadataStore();
    const isStartNode = metadata.startNodeId === nodeId;

    const handleSetStartNode = () => {
        setMetadata({ startNodeId: nodeId });
    };

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant={isStartNode ? "default" : "ghost"}
                        size="icon"
                        className={cn(
                            "h-7 w-7",
                            isStartNode && "bg-amber-500 hover:bg-amber-600",
                            className
                        )}
                        onClick={handleSetStartNode}
                    >
                        <Star
                            className={cn(
                                "h-3.5 w-3.5",
                                isStartNode && "fill-current"
                            )}
                        />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    {isStartNode ? "Start Node" : "Set as Start Node"}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}
