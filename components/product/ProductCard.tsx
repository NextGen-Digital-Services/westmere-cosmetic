"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { useStore } from "@/lib/store/StoreProvider";
import { discountPercent, formatINR } from "@/lib/utils/format";
import { ProductImageTile } from "@/components/ui/ProductImageTile";
import { useReducedMotionSafe } from "@/lib/hooks/useReducedMotionSafe";
import { ProductCardList } from "./ProductCardList";

export function ProductCard({ product, layout = "grid" }: { product: Product; layout?: "grid" | "list" }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const reduce = useReducedMotionSafe();
  const wished = isWishlisted(product.id);
  const off = discountPercent(product.mrp, product.price);
  const outOfStock = product.stock <= 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  if (layout === "list") {
    return (
      <ProductCardList
        product={product}
        justAdded={justAdded}
        onQuickView={() => setQuickViewProduct(product)}
        onAdd={handleAdd}
      />
    );
  }

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex h-full flex-col border border-[#E6D8C5] bg-[#FBF5EC]"
    >
      <div className="relative aspect-[4/4.2] w-full overflow-hidden border-b border-[#E6D8C5] bg-[#F3E6D3]">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <ProductImageTile src={product.image} alt={product.name} />
        </Link>
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1">
          {off > 0 ? <span className="bg-[#C9707F] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FBF5EC]">-{off}%</span> : null}
          {product.tags.includes("Bridal") ? <span className="bg-[#1B2F6B] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F4DDA8]">Bridal</span> : null}
        </div>
        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`flex h-9 w-9 items-center justify-center border border-[#E6D8C5] transition-colors ${
              wished ? "bg-[#E8B4B8] text-[#1B2F6B]" : "bg-[#FBF5EC] text-[#3A2A22] hover:bg-[#F7DADC]"
            }`}
          >
            <Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center border border-[#E6D8C5] bg-[#FBF5EC] text-[#3A2A22] transition-colors hover:bg-[#F3E6D3]"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="micro-label text-[#7A6A60]">{product.unitLabel}</span>
            {outOfStock ? (
              <span className="text-[11px] font-medium text-[#C9707F]">Restocking</span>
            ) : product.stock <= product.lowStockThreshold ? (
              <span className="text-[11px] font-medium text-[#D9962B]">Only {product.stock} left</span>
            ) : null}
          </div>
          <Link href={`/product/${product.slug}`}>
            <h3 className="mt-1.5 line-clamp-2 font-display text-lg font-medium leading-snug text-[#1B2F6B] transition-colors group-hover:text-[#142456]">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#3A2A22]">{formatINR(product.price)}</span>
            {off > 0 ? <span className="text-xs text-[#7A6A60] line-through">{formatINR(product.mrp)}</span> : null}
          </div>
          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAdd}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#1B2F6B] bg-[#1B2F6B] px-3 text-xs font-medium uppercase tracking-widest text-[#FBF5EC] transition-colors hover:bg-[#142456] disabled:border-[#E6D8C5] disabled:bg-[#F3E6D3] disabled:text-[#7A6A60]"
          >
            {justAdded ? <Check className="h-4 w-4 text-[#F4DDA8]" /> : <ShoppingBag className="h-4 w-4" />}
            {outOfStock ? "Out of Stock" : justAdded ? "Added to Bag" : "Add to Bag"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
