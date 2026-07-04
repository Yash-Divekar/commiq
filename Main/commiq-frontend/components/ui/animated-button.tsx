"use client";

import * as React from "react";
import usePrefersReducedMotion from "@/components/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "ghost" | "solid";
};

const AnimatedButton = React.forwardRef<HTMLButtonElement, Props>(({ className = "", variant = "ghost", children, ...props }, ref) => {
  const prefersReduced = usePrefersReducedMotion();

  const base = "inline-flex items-center justify-center rounded-md p-1 transition-transform duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500";
  const hover = prefersReduced ? "" : "hover:-translate-y-0.5 hover:shadow-sm";
  const bg = variant === "solid" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white" : "hover:bg-gray-100 dark:hover:bg-[#0f1417]";

  return (
    <button ref={ref} {...props} className={cn(base, hover, bg, className)}>
      {children}
    </button>
  );
});

AnimatedButton.displayName = "AnimatedButton";

export default AnimatedButton;
