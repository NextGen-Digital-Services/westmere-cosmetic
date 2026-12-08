"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { products, wishlist } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Saved Items"
          title="Your Wishlist"
          subtitle="Keep favourite bridal facials, waxing heaters, and tools ready for reorder."
        />

        {saved.length === 0 ? (
          <div className="border border-[#E6D8C5] bg-[#F3E6D3] p-12 text-center">
            <p className="font-display text-2xl text-[#1B2F6B]">No saved products yet</p>
            <Link
              href="/shop"
              className="mt-5 inline-flex min-h-[44px] items-center bg-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]"
            >
              Explore Supplies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
