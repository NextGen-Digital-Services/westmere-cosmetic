"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductImageTile } from "@/components/ui/ProductImageTile";
import { formatINR } from "@/lib/utils/format";

export function BridalFeatureBand() {
  const { products } = useStore();
  const kits = products.filter(
    (p) => p.status === "Active" && p.category === "facial-kits-skin-care"
  ).slice(0, 4);

  return (
    <section className="bg-[#1B2F6B] py-16 text-[#FBF5EC] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          tone="light"
          eyebrow="Bridal & Skin Care"
          title="Bridal & Facial Ritual Boxes"
          subtitle="Pre-portioned multi-step salon boxes for bridal prep, hydration, and express clean-ups."
          action={
            <Link
              href="/categories/facial-kits-skin-care"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#D9962B] px-6 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B] hover:bg-[#F4DDA8]"
            >
              All Facial Kits <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {kits.map((kit) => (
            <Link
              key={kit.id}
              href={`/product/${kit.slug}`}
              className="group flex flex-col border border-[#FBF5EC]/20 bg-[#142456] p-4 transition-colors hover:border-[#D9962B]"
            >
              <div className="relative aspect-square w-full border border-[#FBF5EC]/15 bg-[#F7DADC]">
                <ProductImageTile src={kit.image} alt={kit.name} frameClassName="bg-[#F7DADC]" />
              </div>
              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <span className="micro-label text-[#F4DDA8]">{kit.unitLabel}</span>
                  <h3 className="mt-1 font-display text-lg font-medium text-[#FBF5EC]">
                    {kit.name}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#FBF5EC]/15 pt-3">
                  <span className="font-semibold text-[#F4DDA8]">{formatINR(kit.price)}</span>
                  <span className="text-xs text-[#F3E6D3]">Inspect Box →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
