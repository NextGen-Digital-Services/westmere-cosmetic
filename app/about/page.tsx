"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

export default function AboutPage() {
  const { settings, products, categories } = useStore();

  return (
    <div className="bg-[#FBF5EC]">
      <section className="border-b border-[#E6D8C5] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <SectionHeading
              eyebrow="Our Supply House"
              title={`About ${settings.brandName}`}
              subtitle={settings.tagline}
            />
            <p className="text-sm leading-relaxed text-[#3A2A22]">
              Designed for working parlours, freelance bridal artists, and treatment cabins,{" "}
              {settings.brandName} brings together equipment, waxing consumables, manicure-pedicure tools,
              and multi-step facial kits in one calm, transparent supply storefront.
            </p>
            <p className="text-sm leading-relaxed text-[#7A6A60]">
              Every item in our {products.length}-SKU catalogue across {categories.length} salon divisions
              reflects practical day-to-day cabin needs—without inflated promises or guesswork.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/shop"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]"
              >
                Explore Catalogue <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/wholesale"
                className="inline-flex min-h-[44px] items-center border border-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B]"
              >
                Partner With Us
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="aspect-square border border-[#E6D8C5] bg-[#F3E6D3] p-4">
              <ProductImageTile
                src="/products/product_07_professional_tabletop_facial_steamer.png"
                alt="Professional Tabletop Facial Steamer"
              />
            </div>
            <div className="aspect-square border border-[#E6D8C5] bg-[#F7DADC] p-4">
              <ProductImageTile
                src="/products/product_25_professional_hair_straightener_&_hair_dryer_set.png"
                alt="Professional Hair Straightener & Hair Dryer Set"
                frameClassName="bg-[#F7DADC]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
