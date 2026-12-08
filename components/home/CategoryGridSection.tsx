"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductImageTile } from "@/components/ui/ProductImageTile";
import { Reveal } from "@/components/ui/Reveal";

export function CategoryGridSection() {
  const { categories, products } = useStore();

  return (
    <section className="border-b border-[#E6D8C5] bg-[#FBF5EC] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Curated Divisions"
          title="Shop by Category"
          subtitle="Structured around every station in a working salon or bridal studio."
          action={
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 border-b border-[#1B2F6B] pb-1 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B] hover:text-[#D9962B]"
            >
              View Full Catalogue <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, idx) => {
            const count = products.filter((p) => p.category === cat.slug && p.status === "Active").length;
            return (
              <Reveal key={cat.id} delay={idx * 0.04}>
                <Link
                  href={`/categories/${cat.slug}`}
                  className="group flex h-full flex-col border border-[#E6D8C5] bg-[#F3E6D3] transition-colors hover:border-[#1B2F6B] hover:bg-[#F7DADC]"
                >
                  <div className="relative aspect-[4/3] w-full border-b border-[#E6D8C5] bg-[#FBF5EC]">
                    <ProductImageTile src={cat.image} alt={cat.name} />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="micro-label text-[#C9707F]">{count} Products</p>
                      <h3 className="mt-1 font-display text-xl font-medium text-[#1B2F6B]">
                        {cat.name}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#3A2A22] group-hover:text-[#1B2F6B]">
                      Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
