"use client";

import React, { useMemo, useState } from "react";
import { useStore } from "@/lib/store/StoreProvider";
import { CategorySlug, SubTag } from "@/lib/types";
import { ProductCard } from "@/components/product/ProductCard";
import { ShopFiltersBar } from "./ShopFiltersBar";

interface ShopCatalogViewProps {
  initialCategory?: CategorySlug | "all";
  hideCategorySelect?: boolean;
}

export function ShopCatalogView({
  initialCategory = "all",
  hideCategorySelect = false,
}: ShopCatalogViewProps) {
  const { products, categories } = useStore();
  const priceCap = useMemo(
    () => Math.max(4000, ...products.map((p) => p.price)),
    [products]
  );

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(initialCategory);
  const [selectedTag, setSelectedTag] = useState<SubTag | "all">("all");
  const [maxPrice, setMaxPrice] = useState<number>(priceCap);
  const [sort, setSort] = useState<string>("serial");
  const [search, setSearch] = useState<string>("");
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const active = products.filter((p) => {
      if (p.status !== "Active") return false;
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (selectedTag !== "all" && !p.tags.includes(selectedTag)) return false;
      if (p.price > maxPrice) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) return false;
      return true;
    });

    return [...active].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "bestseller") return Number(b.bestseller) - Number(a.bestseller) || a.serial - b.serial;
      return a.serial - b.serial;
    });
  }, [products, selectedCategory, selectedTag, maxPrice, search, sort]);

  return (
    <div className="space-y-8">
      <ShopFiltersBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedTag={selectedTag}
        onTagChange={setSelectedTag}
        maxPrice={maxPrice}
        priceCap={priceCap}
        onMaxPriceChange={setMaxPrice}
        sort={sort}
        onSortChange={setSort}
        search={search}
        onSearchChange={setSearch}
        layout={layout}
        onLayoutChange={setLayout}
        resultCount={filtered.length}
        hideCategorySelect={hideCategorySelect}
      />

      {filtered.length === 0 ? (
        <div className="border border-[#E6D8C5] bg-[#F3E6D3] p-12 text-center">
          <p className="font-display text-2xl text-[#1B2F6B]">No products match these filters</p>
          <p className="mt-2 text-sm text-[#7A6A60]">
            Try raising the price slider or clearing your tag filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(initialCategory);
              setSelectedTag("all");
              setMaxPrice(priceCap);
              setSearch("");
            }}
            className="mt-5 min-h-[44px] bg-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]"
          >
            Reset Filters
          </button>
        </div>
      ) : layout === "grid" ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} layout="grid" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} layout="list" />
          ))}
        </div>
      )}
    </div>
  );
}
