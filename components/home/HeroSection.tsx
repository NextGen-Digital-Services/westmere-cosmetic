"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store/StoreProvider";
import { useParallax } from "@/lib/hooks/useParallax";
import { ProductImageTile } from "@/components/ui/ProductImageTile";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function HeroSection() {
  const { cms, products, categories } = useStore();
  const { ref, y } = useParallax([-12, 12]);
  const p1 = products[0];
  const p2 = products[3];
  const p3 = products[27];

  return (
    <section ref={ref} className="border-b border-[#E6D8C5] bg-[#FBF5EC]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="lg:col-span-6">
          <p className="micro-label inline-flex items-center gap-2 bg-[#F4DDA8] px-3 py-1 text-[#3A2A22]">
            <Sparkles className="h-3.5 w-3.5 text-[#D9962B]" />
            {cms.hero.eyebrow}
          </p>
          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.06] tracking-tight text-[#1B2F6B] sm:text-5xl lg:text-6xl">
            {cms.hero.headline}
          </h1>
          <p className="font-accent mt-5 max-w-xl text-xl italic leading-relaxed text-[#7A6A60]">
            {cms.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/shop"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#D9962B] px-7 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B] transition-colors hover:bg-[#F4DDA8]"
            >
              {cms.hero.primaryCtaLabel} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/wholesale"
              className="inline-flex min-h-[48px] items-center border border-[#1B2F6B] bg-[#FBF5EC] px-7 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B] transition-colors hover:bg-[#F3E6D3]"
            >
              {cms.hero.secondaryCtaLabel}
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E6D8C5] pt-6">
            <div>
              <p className="font-display text-2xl font-semibold text-[#1B2F6B] sm:text-3xl">
                <AnimatedCounter target={products.length} />
              </p>
              <p className="text-xs text-[#7A6A60]">Curated SKUs</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[#1B2F6B] sm:text-3xl">
                <AnimatedCounter target={categories.length} />
              </p>
              <p className="text-xs text-[#7A6A60]">Salon Divisions</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[#1B2F6B] sm:text-3xl">
                100%
              </p>
              <p className="text-xs text-[#7A6A60]">Studio Grade</p>
            </div>
          </div>
        </div>

        <motion.div style={{ y }} className="grid grid-cols-12 gap-4 lg:col-span-6">
          <Link
            href={p3 ? `/product/${p3.slug}` : "/shop"}
            className="group relative col-span-7 aspect-[4/5] border border-[#E6D8C5] bg-[#F7DADC] p-4"
          >
            <ProductImageTile
              src={p3?.image}
              alt={p3?.name ?? "Bridal Facial Kit"}
              priority
              frameClassName="bg-[#F7DADC]"
            />
            <span className="absolute bottom-3 left-3 bg-[#1B2F6B] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#F4DDA8]">
              Bridal Studio
            </span>
          </Link>

          <div className="col-span-5 flex flex-col gap-4">
            <Link
              href={p2 ? `/product/${p2.slug}` : "/shop"}
              className="group relative aspect-square border border-[#E6D8C5] bg-[#F3E6D3] p-3"
            >
              <ProductImageTile
                src={p2?.image}
                alt={p2?.name ?? "Double Pot Waxing Heater"}
                priority
                frameClassName="bg-[#F3E6D3]"
              />
            </Link>
            <Link
              href={p1 ? `/product/${p1.slug}` : "/shop"}
              className="group relative aspect-square border border-[#E6D8C5] bg-[#1B2F6B] p-3"
            >
              <ProductImageTile
                src={p1?.image}
                alt={p1?.name ?? "Large Salon Bag"}
                frameClassName="bg-[#F3E6D3]"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
