"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ShoppingBag, Heart, Minus, Plus, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { discountPercent, formatINR } from "@/lib/utils/format";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();
  const [qty, setQty] = useState(1);

  if (!quickViewProduct) return null;
  const p = quickViewProduct;
  const off = discountPercent(p.mrp, p.price);
  const wished = isWishlisted(p.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={p.name}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1B2F6B]/60 p-4"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-[#E6D8C5] bg-[#FBF5EC] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center border border-[#E6D8C5] bg-[#FBF5EC] text-[#3A2A22] hover:bg-[#F3E6D3]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-square bg-[#F3E6D3] p-6">
          <ProductImageTile src={p.image} alt={p.name} sizes="(max-width: 768px) 90vw, 400px" />
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <p className="micro-label text-[#C9707F]">
              {p.sku} · {p.unitLabel}
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#1B2F6B]">
              {p.name}
            </h2>
            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-xl font-semibold text-[#3A2A22]">{formatINR(p.price)}</span>
              {off > 0 ? (
                <>
                  <span className="text-sm text-[#7A6A60] line-through">{formatINR(p.mrp)}</span>
                  <span className="bg-[#F4DDA8] px-2 py-0.5 text-xs font-semibold text-[#3A2A22]">
                    Save {off}%
                  </span>
                </>
              ) : null}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#7A6A60]">
              {p.description}
            </p>
            <dl className="mt-4 space-y-1.5 border-t border-[#E6D8C5] pt-3 text-xs">
              {p.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-2">
                  <dt className="text-[#7A6A60]">{s.label}</dt>
                  <dd className="font-medium text-[#3A2A22]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#E6D8C5] pt-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#E6D8C5] bg-[#F3E6D3]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-10 items-center justify-center text-[#3A2A22]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(Math.max(1, p.stock), q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-11 w-10 items-center justify-center text-[#3A2A22]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                disabled={p.stock <= 0}
                onClick={() => {
                  addToCart(p, qty);
                  setQuickViewProduct(null);
                  setQty(1);
                }}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#1B2F6B] px-4 text-xs font-medium uppercase tracking-widest text-[#FBF5EC] hover:bg-[#142456] disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" />
                {p.stock > 0 ? "Add to Bag" : "Out of Stock"}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(p.id)}
                aria-label="Toggle wishlist"
                className={`flex h-11 w-11 items-center justify-center border border-[#E6D8C5] ${
                  wished ? "bg-[#E8B4B8] text-[#1B2F6B]" : "bg-[#FBF5EC] text-[#3A2A22]"
                }`}
              >
                <Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} />
              </button>
            </div>
            <Link
              href={`/product/${p.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#1B2F6B] hover:text-[#D9962B]"
            >
              View full details <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
