import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "dark",
  action,
}: SectionHeadingProps) {
  const isLight = tone === "light";
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <p
          className={`micro-label mb-2 ${
            isLight ? "text-[#F4DDA8]" : "text-[#C9707F]"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`font-display text-3xl font-medium tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] ${
            isLight ? "text-[#FBF5EC]" : "text-[#1B2F6B]"
          }`}
        >
          {title}
        </h2>
        {subtitle ? (
          <p
            className={`font-accent mt-2.5 text-lg italic leading-relaxed sm:text-xl ${
              isLight ? "text-[#F3E6D3]" : "text-[#7A6A60]"
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
