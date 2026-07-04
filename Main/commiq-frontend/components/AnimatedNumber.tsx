"use client";

import React, { useEffect, useRef, useState } from "react";
import usePrefersReducedMotion from "@/components/usePrefersReducedMotion";

type Props = {
  value: number;
  duration?: number; // ms
  format?: (v: number) => string;
  className?: string;
};

export default function AnimatedNumber({ value, duration = 900, format, className = "" }: Props) {
  const prefersReduced = usePrefersReducedMotion();
  const [current, setCurrent] = useState(prefersReduced ? value : 0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const fromRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReduced) {
      setCurrent(value);
      return;
    }

    // animate from current to value
    fromRef.current = current;
    const start = performance.now();
    startRef.current = start;

    const step = (now: number) => {
      const elapsed = now - (startRef.current || start);
      const t = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(fromRef.current + (value - fromRef.current) * eased);
      setCurrent(next);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, prefersReduced]);

  const out = format ? format(current) : current.toLocaleString();

  return <span className={className}>{out}</span>;
}
