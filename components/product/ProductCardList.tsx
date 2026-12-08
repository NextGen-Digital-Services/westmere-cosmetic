"use client";

import React from "react";
import Link from "next/link";
import { Eye, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/lib/types";
import { discountPercent, formatINR } from "@/lib/utils/format";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

interface ProductCardListProps {
  product: Product;
  justAdded: boolean;
  onQuickView: () => void;
  onAdd: (e: React.MouseEvent) => void;
}

export function ProductCardList({
  product,
  justAdded,
  onQuickView,
  onAdd,
}: ProductCardListProps) {
  const off = discountPercent(product.mrp, product.price);
  const outOfStock = product.stock <= 0;

  return (
    <article className="group flex flex-col gap-4 border border-[#E6D8C5] bg-[#FBF5EC] p-4 sm:flex-row sm:items-center">
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square w-full shrink-0 border border-[#E6D8C5] bg-[#F3E6D3] sm:w-44"
      >
        <ProductImageTile src={product.image} alt={product.name} />
      </Link>
      <div className="flex flex-1 flex-col justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="micro-label text-[#C9707F]">{product.sku}</span>
            {product.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="bg-[#F4DDA8] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#3A2A22]">
                {tag}
              </span>
            ))}
          </div>
          <Link href={`/product/${product.slug}`}>
            <h3 className="mt-1.5 font-display text-xl font-medium text-[#1B2F6B] hover:text-[#142456]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-sm text-[#7A6A60]">{product.shortDescription}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6D8C5] pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-[#1B2F6B]">{formatINR(product.price)}</span>
            {off > 0 ? <span className="text-xs text-[#7A6A60] line-through">{formatINR(product.mrp)}</span> : null}
            <span className="text-xs text-[#7A6A60]">· {product.unitLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onQuickView}
              aria-label={`Quick view ${product.name}`}
              className="flex h-11 w-11 items-center justify-center border border-[#E6D8C5] bg-[#F3E6D3] text-[#3A2A22] hover:border-[#1B2F6B]"
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={outOfStock}
              onClick={onAdd}
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#1B2F6B] px-5 text-xs font-medium uppercase tracking-wider text-[#FBF5EC] transition-colors hover:bg-[#142456] disabled:opacity-50"
            >
              {justAdded ? <Check className="h-4 w-4 text-[#F4DDA8]" /> : <ShoppingBag className="h-4 w-4" />}
              {outOfStock ? "Out of Stock" : justAdded ? "Added" : "Add to Bag"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
