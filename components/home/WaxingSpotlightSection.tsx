"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { ProductImageTile } from "@/components/ui/ProductImageTile";
import { formatINR } from "@/lib/utils/format";

export function WaxingSpotlightSection() {
  const { products, addToCart } = useStore();
  const honeyWax = products.find((p) => p.id === "prod-19");
  const riceWax = products.find((p) => p.id === "prod-18");
  const hardWax = products.find((p) => p.id === "prod-20");
  const heater = products.find((p) => p.id === "prod-04");

  const spotlightItems = [honeyWax, riceWax, hardWax, heater].filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <section className="border-b border-[#E6D8C5] bg-[#F3E6D3] py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="micro-label text-[#C9707F]">Waxing Studio Spotlight</p>
          <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#1B2F6B] sm:text-4xl">
            Honey, Rice & Brazilian Hard Wax Systems
          </h2>
          <p className="font-accent mt-3 text-lg italic text-[#7A6A60]">
            Pair dual-pot heaters with golden honey wax, gentle rice wax, and stripless hard wax beads.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-[#3A2A22]">
            <li className="flex items-center gap-2.5">
              <Check className="h-4 w-4 text-[#D9962B]" /> Dual independent thermal chambers
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="h-4 w-4 text-[#D9962B]" /> Tear-resistant non-woven strips & birch spatulas
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="h-4 w-4 text-[#D9962B]" /> Dedicated upright waxing kit storage bag
            </li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/categories/waxing-hair-removal"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC] hover:bg-[#142456]"
            >
              Shop Waxing Range <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-7">
          {spotlightItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between border border-[#E6D8C5] bg-[#FBF5EC] p-3.5"
            >
              <Link
                href={`/product/${item.slug}`}
                className="relative aspect-square w-full border border-[#E6D8C5] bg-[#F3E6D3]"
              >
                <ProductImageTile src={item.image} alt={item.name} />
              </Link>
              <div className="mt-3">
                <Link href={`/product/${item.slug}`}>
                  <h3 className="line-clamp-2 font-display text-base font-medium text-[#1B2F6B]">
                    {item.name}
                  </h3>
                </Link>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#3A2A22]">
                    {formatINR(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item, 1)}
                    className="bg-[#D9962B] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#1B2F6B] hover:bg-[#F4DDA8]"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
