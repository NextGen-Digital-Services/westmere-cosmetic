import React from "react";
import { BRAND_CONFIG } from "@/lib/brand";

interface BrandWordmarkProps {
  name?: string;
  tone?: "dark" | "light";
  className?: string;
}

export function BrandWordmark({
  name = BRAND_CONFIG.BRAND_NAME,
  tone = "dark",
  className = "",
}: BrandWordmarkProps) {
  const fill = tone === "light" ? "#FBF5EC" : "#1B2F6B";
  const accent = "#D9962B";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="180"
        height="34"
        viewBox="0 0 180 34"
        role="img"
        aria-label={name}
        className="h-7 w-auto sm:h-8"
      >
        <line x1="0" y1="30" x2="36" y2="30" stroke={accent} strokeWidth="1.75" />
        <text
          x="0"
          y="23"
          fill={fill}
          style={{
            fontFamily: "var(--font-bodoni), Georgia, serif",
            fontSize: "21px",
            fontWeight: 600,
            letterSpacing: "0.04em",
          }}
        >
          {name}
        </text>
      </svg>
    </span>
  );
}
