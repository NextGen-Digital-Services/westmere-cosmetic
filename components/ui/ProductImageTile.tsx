"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

interface ProductImageTileProps {
  src?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  frameClassName?: string;
  imageClassName?: string;
}

export function ProductImageTile({
  src,
  alt,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  priority = false,
  frameClassName = "bg-[#F3E6D3]",
  imageClassName = "object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105",
}: ProductImageTileProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-3 border border-[#E6D8C5] bg-[#F7DADC] p-5 text-center ${frameClassName}`}
      >
        <div className="flex h-12 w-12 items-center justify-center border border-[#C9707F]/40 bg-[#FBF5EC] text-[#1B2F6B]">
          <Sparkles className="h-5 w-5" />
        </div>
        <span className="font-display text-sm font-medium leading-snug text-[#3A2A22]">
          {alt}
        </span>
        <span className="micro-label text-[#7A6A60]">Studio Preview</span>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden ${frameClassName}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setErrored(true)}
        className={imageClassName}
      />
    </div>
  );
}
