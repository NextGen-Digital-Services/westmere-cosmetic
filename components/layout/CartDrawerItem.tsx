"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Product } from "@/lib/types";
import { formatINR } from "@/lib/utils/format";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

interface CartDrawerItemProps {
  product: Product;
  variantId?: string;
  quantity: number;
  onCloseDrawer: () => void;
  onUpdateQty: (productId: string, variantId: string | undefined, qty: number) => void;
  onRemove: (productId: string, variantId?: string) => void;
}

export function CartDrawerItem({
  product,
  variantId,
  quantity,
  onCloseDrawer,
  onUpdateQty,
  onRemove,
}: CartDrawerItemProps) {
  return (
    <li className="flex gap-3 py-4">
      <div className="relative h-20 w-20 shrink-0 border border-[#E6D8C5] bg-[#F3E6D3]">
        <ProductImageTile
          src={product.image}
          alt={product.name}
          sizes="80px"
          imageClassName="object-contain p-1.5"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            onClick={onCloseDrawer}
            className="line-clamp-2 font-display text-sm font-medium text-[#1B2F6B]"
          >
            {product.name}
          </Link>
          <button
            type="button"
            onClick={() => onRemove(product.id, variantId)}
            aria-label={`Remove ${product.name}`}
            className="p-1 text-[#7A6A60] hover:text-[#C9707F]"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center border border-[#E6D8C5]">
            <button
              type="button"
              onClick={() => onUpdateQty(product.id, variantId, quantity - 1)}
              aria-label="Decrease quantity"
              className="flex h-8 w-8 items-center justify-center"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-7 text-center text-xs font-medium">{quantity}</span>
            <button
              type="button"
              onClick={() => onUpdateQty(product.id, variantId, quantity + 1)}
              aria-label="Increase quantity"
              className="flex h-8 w-8 items-center justify-center"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <span className="text-sm font-semibold text-[#3A2A22]">
            {formatINR(product.price * quantity)}
          </span>
        </div>
      </div>
    </li>
  );
}
