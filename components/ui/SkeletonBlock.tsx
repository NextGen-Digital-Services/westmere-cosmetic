import React from "react";

export function SkeletonBlock({ className = "h-6 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-[#E6D8C5]/70 ${className}`}
    />
  );
}
