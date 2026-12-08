"use client";

import React, { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag, Truck, CheckCircle2 } from "lucide-react";
import { Product } from "@/lib/types";
import { useStore } from "@/lib/store/StoreProvider";
import { discountPercent, formatINR } from "@/lib/utils/format";

export function ProductDetailInfo({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, paymentConfig } = useStore();
  const [qty, setQty] = useState(1);
  const wished = isWishlisted(product.id);
  const off = discountPercent(product.mrp, product.price);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="micro-label text-[#C9707F]">SKU {product.sku}</span>
          {product.tags.map((t) => (
            <span
              key={t}
              className="bg-[#F4DDA8] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#3A2A22]"
            >
              {t}
            </span>
          ))}
        </div>
        <h1 className="mt-2 font-display text-3xl font-medium text-[#1B2F6B] sm:text-4xl">
          {product.name}
        </h1>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-2xl font-semibold text-[#3A2A22]">{formatINR(product.price)}</span>
          {off > 0 ? (
            <>
              <span className="text-base text-[#7A6A60] line-through">{formatINR(product.mrp)}</span>
              <span className="bg-[#C9707F] px-2 py-0.5 text-xs font-semibold text-[#FBF5EC]">
                Save {off}%
              </span>
            </>
          ) : null}
        </div>
        <p className="mt-2 text-xs font-medium text-[#1B2F6B]">
          {product.stock > 0
            ? `In Stock (${product.stock} ${product.unitLabel} available)`
            : "Currently Out of Stock"}
        </p>
      </div>

      <p className="text-sm leading-relaxed text-[#3A2A22]">{product.description}</p>

      <div className="flex flex-wrap items-center gap-3 border-y border-[#E6D8C5] py-5">
        <div className="flex items-center border border-[#E6D8C5] bg-[#F3E6D3]">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="flex h-12 w-11 items-center justify-center"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-sm font-semibold">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}
            aria-label="Increase quantity"
            className="flex h-12 w-11 items-center justify-center"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <button
          type="button"
          disabled={product.stock <= 0}
          onClick={() => addToCart(product, qty)}
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC] hover:bg-[#142456] disabled:opacity-50"
        >
          <ShoppingBag className="h-4 w-4" />
          {product.stock > 0 ? "Add to Salon Bag" : "Out of Stock"}
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`flex h-12 w-12 items-center justify-center border border-[#E6D8C5] ${
            wished ? "bg-[#E8B4B8] text-[#1B2F6B]" : "bg-[#F3E6D3] text-[#3A2A22]"
          }`}
        >
          <Heart className={`h-5 w-5 ${wished ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="space-y-2 bg-[#F3E6D3] p-4 text-xs text-[#3A2A22]">
        <p className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-[#1B2F6B]" />
          Free standard delivery on orders above {formatINR(paymentConfig.freeShippingThreshold)}
        </p>
        <p className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#1B2F6B]" />
          Bulk parlour enquiries welcome via our Wholesale desk
        </p>
      </div>

      <div className="border border-[#E6D8C5]">
        <p className="micro-label border-b border-[#E6D8C5] bg-[#F3E6D3] px-4 py-2.5 text-[#1B2F6B]">
          Specifications
        </p>
        <dl className="divide-y divide-[#E6D8C5] text-sm">
          {product.specs.map((s) => (
            <div key={s.label} className="flex justify-between gap-4 px-4 py-2.5">
              <dt className="text-[#7A6A60]">{s.label}</dt>
              <dd className="font-medium text-[#3A2A22]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
