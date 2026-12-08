"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ZoomIn } from "lucide-react";
import { Product } from "@/lib/types";
import { useStore } from "@/lib/store/StoreProvider";
import { ProductImageTile } from "@/components/ui/ProductImageTile";
import { ProductCard } from "./ProductCard";
import { ProductReviewsBlock } from "./ProductReviewsBlock";
import { ProductDetailInfo } from "./ProductDetailInfo";

export function ProductDetailView({ slug }: { slug: string }) {
  const { products, categories, trackRecentlyViewed, recentlyViewed } = useStore();
  const product: Product | undefined = products.find((p) => p.slug === slug);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (product) trackRecentlyViewed(product.id);
  }, [product, trackRecentlyViewed]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-[#1B2F6B]">Product not found</h1>
        <Link
          href="/shop"
          className="mt-4 inline-block bg-[#1B2F6B] px-6 py-3 text-xs uppercase tracking-widest text-[#FBF5EC]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.slug === product.category);
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category && p.status === "Active")
    .slice(0, 4);
  const recentItems = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  return (
    <div className="bg-[#FBF5EC]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#7A6A60]">
          <Link href="/" className="hover:text-[#1B2F6B]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#1B2F6B]">Shop</Link>
          {category ? (
            <>
              <span>/</span>
              <Link href={`/categories/${category.slug}`} className="hover:text-[#1B2F6B]">
                {category.name}
              </Link>
            </>
          ) : null}
          <span>/</span>
          <span className="text-[#1B2F6B]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label="Toggle image zoom"
              className="group relative aspect-square w-full overflow-hidden border border-[#E6D8C5] bg-[#F3E6D3]"
            >
              <ProductImageTile
                src={product.image}
                alt={product.name}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                imageClassName={`object-contain p-6 transition-transform duration-300 ${
                  zoomed ? "scale-150" : "group-hover:scale-105"
                }`}
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 border border-[#E6D8C5] bg-[#FBF5EC] px-2.5 py-1 text-[11px] text-[#3A2A22]">
                <ZoomIn className="h-3.5 w-3.5" /> {zoomed ? "Reset Zoom" : "Click to Zoom"}
              </span>
            </button>
          </div>

          <div className="lg:col-span-6">
            <ProductDetailInfo product={product} />
          </div>
        </div>

        <div className="mt-14 border-t border-[#E6D8C5] pt-12">
          <ProductReviewsBlock product={product} />
        </div>

        {related.length > 0 ? (
          <div className="mt-14 border-t border-[#E6D8C5] pt-12">
            <h2 className="font-display text-2xl font-medium text-[#1B2F6B]">Related Supplies</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        ) : null}

        {recentItems.length > 0 ? (
          <div className="mt-14 border-t border-[#E6D8C5] pt-12">
            <h2 className="font-display text-2xl font-medium text-[#1B2F6B]">Recently Viewed</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recentItems.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
