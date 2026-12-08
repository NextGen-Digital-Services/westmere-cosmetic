"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

export function MegaMenu({ onClose }: { onClose: () => void }) {
  const { categories } = useStore();

  return (
    <div
      onMouseLeave={onClose}
      className="absolute left-0 right-0 top-full z-40 border-b border-[#E6D8C5] bg-[#FBF5EC] py-7"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.slug}`}
            onClick={onClose}
            className="group flex items-center gap-3.5 border border-[#E6D8C5] bg-[#F3E6D3] p-3 transition-colors hover:border-[#1B2F6B] hover:bg-[#F7DADC]"
          >
            <div className="relative h-14 w-14 shrink-0 border border-[#E6D8C5] bg-[#FBF5EC]">
              <ProductImageTile src={cat.image} alt={cat.name} sizes="56px" imageClassName="object-contain p-1.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-medium text-[#1B2F6B]">{cat.name}</p>
              <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#7A6A60] group-hover:text-[#1B2F6B]">
                Explore <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
