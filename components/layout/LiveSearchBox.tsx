"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { formatINR } from "@/lib/utils/format";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

export function LiveSearchBox({ onNavigate }: { onNavigate?: () => void }) {
  const { products } = useStore();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const router = useRouter();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.status === "Active" &&
          (p.name.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [query, products]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setFocused(false);
    onNavigate?.();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="relative w-full">
      <form onSubmit={submit} className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#7A6A60]" />
        <input
          type="search"
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search waxing, bridal kits, tools..."
          aria-label="Search products"
          className="h-10 w-full border border-[#E6D8C5] bg-[#F3E6D3] pl-9 pr-8 text-sm text-[#3A2A22] placeholder:text-[#7A6A60] focus:border-[#1B2F6B] focus:bg-[#FBF5EC] focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2.5 text-[#7A6A60] hover:text-[#3A2A22]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </form>

      {focused && query.trim().length > 0 ? (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 border border-[#E6D8C5] bg-[#FBF5EC]">
          {matches.length === 0 ? (
            <p className="p-3 text-xs text-[#7A6A60]">No matching supplies found.</p>
          ) : (
            <ul className="divide-y divide-[#E6D8C5]">
              {matches.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={() => {
                      setFocused(false);
                      onNavigate?.();
                    }}
                    className="flex items-center gap-3 p-2.5 hover:bg-[#F3E6D3]"
                  >
                    <div className="relative h-10 w-10 shrink-0 border border-[#E6D8C5] bg-[#F3E6D3]">
                      <ProductImageTile src={p.image} alt={p.name} sizes="40px" imageClassName="object-contain p-1" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-[#1B2F6B]">{p.name}</p>
                      <p className="text-[11px] text-[#7A6A60]">{formatINR(p.price)}</p>
                    </div>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/search?q=${encodeURIComponent(query.trim())}`}
                  onClick={() => {
                    setFocused(false);
                    onNavigate?.();
                  }}
                  className="block bg-[#F3E6D3] px-3 py-2 text-center text-xs font-medium text-[#1B2F6B] hover:bg-[#F7DADC]"
                >
                  View all results for &ldquo;{query}&rdquo;
                </Link>
              </li>
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
