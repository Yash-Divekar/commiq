"use client";

import React from "react";
import { Info, MoreHorizontal } from "lucide-react";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card";
import AnimatedButton from "@/components/ui/animated-button";

type Props = {
  infoContent?: React.ReactNode;
  onMore?: () => void;
};

export default function CardActions({ infoContent, onMore }: Props) {
  return (
    <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-200">
      {infoContent ? (
        <HoverCard>
          <HoverCardTrigger asChild>
            <AnimatedButton aria-label="Info" className="p-1 rounded-md">
              <Info className="w-4 h-4 text-gray-600 dark:text-gray-300" />
            </AnimatedButton>
          </HoverCardTrigger>
          <HoverCardContent>
            {infoContent}
          </HoverCardContent>
        </HoverCard>
      ) : (
        <AnimatedButton aria-label="Info" className="p-1 rounded-md">
          <Info className="w-4 h-4 text-gray-600 dark:text-gray-300" />
        </AnimatedButton>
      )}

      <AnimatedButton
        aria-label="More"
        onClick={onMore}
        className="p-1 rounded-md"
      >
        <MoreHorizontal className="w-4 h-4 text-gray-600 dark:text-gray-300" />
      </AnimatedButton>
    </div>
  );
}
