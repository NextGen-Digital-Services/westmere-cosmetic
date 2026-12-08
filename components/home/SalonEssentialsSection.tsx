"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";

export function SalonEssentialsSection() {
  const { products } = useStore();
  const essentials = products
    .filter(
      (p) =>
        p.status === "Active" &&
        ["salon-consumables", "salon-bags-organizers", "scissors-grooming-tools", "manicure-pedicure"].includes(
          p.category
        )
    )
    .slice(0, 8);

  return (
    <section className="border-b border-[#E6D8C5] bg-[#FBF5EC] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Daily Station Stock"
          title="Salon Essentials & Organizers"
          subtitle="Keep trolleys hygienic and structured with bags, stainless tools, and treatment disposables."
          action={
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 border-b border-[#1B2F6B] pb-1 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B]"
            >
              Browse All 32 SKUs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {essentials.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
