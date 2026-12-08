"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";

export function BestsellersSection() {
  const { products } = useStore();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const bestsellers = products.filter((p) => p.status === "Active" && p.bestseller);

  const scrollBy = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="border-b border-[#E6D8C5] bg-[#F3E6D3] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Salon Favourites"
          title="Most Reordered Supplies"
          subtitle="Core warmers, waxes, bridal facial boxes, and high-turnover consumables."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Previous bestsellers"
                className="flex h-11 w-11 items-center justify-center border border-[#1B2F6B] bg-[#FBF5EC] text-[#1B2F6B] hover:bg-[#1B2F6B] hover:text-[#FBF5EC]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Next bestsellers"
                className="flex h-11 w-11 items-center justify-center border border-[#1B2F6B] bg-[#FBF5EC] text-[#1B2F6B] hover:bg-[#1B2F6B] hover:text-[#FBF5EC]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          }
        />

        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {bestsellers.map((p) => (
            <div key={p.id} className="w-[260px] shrink-0 snap-start sm:w-[290px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
