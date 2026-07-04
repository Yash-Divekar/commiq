"use client";

import React from "react";

type Props = {
  className?: string;
};

export default function Skeleton({ className = "" }: Props) {
  return <div className={`animate-pulse bg-gray-100 dark:bg-neutral-800 rounded ${className}`} />;
}
