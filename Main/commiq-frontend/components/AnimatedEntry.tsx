"use client";

import { useEffect, useState, ReactNode } from "react";
import usePrefersReducedMotion from "@/components/usePrefersReducedMotion";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export default function AnimatedEntry({ children, delay = 0, className = "" }: Props) {
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) return; // no animation
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay, prefersReduced]);

  return (
    <div
      className={
        "transform-gpu transition-all duration-500 ease-out " +
        (visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3") +
        (className ? ` ${className}` : "")
      }
    >
      {children}
    </div>
  );
}
