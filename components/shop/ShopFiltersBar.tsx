"use client";

import React from "react";
import { LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import { Category, CategorySlug, SubTag } from "@/lib/types";
import { formatINR } from "@/lib/utils/format";

interface ShopFiltersBarProps {
  categories: Category[];
  selectedCategory: CategorySlug | "all";
  onCategoryChange: (cat: CategorySlug | "all") => void;
  selectedTag: SubTag | "all";
  onTagChange: (tag: SubTag | "all") => void;
  maxPrice: number;
  priceCap: number;
  onMaxPriceChange: (p: number) => void;
  sort: string;
  onSortChange: (s: string) => void;
  search: string;
  onSearchChange: (q: string) => void;
  layout: "grid" | "list";
  onLayoutChange: (l: "grid" | "list") => void;
  resultCount: number;
  hideCategorySelect?: boolean;
}

const TAGS: (SubTag | "all")[] = ["all", "Bridal", "Professional", "Bestseller", "New"];

export function ShopFiltersBar(props: ShopFiltersBarProps) {
  return (
    <div className="space-y-4 border border-[#E6D8C5] bg-[#F3E6D3] p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="relative md:col-span-4">
          <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#7A6A60]" />
          <input
            type="search"
            value={props.search}
            onChange={(e) => props.onSearchChange(e.target.value)}
            placeholder="Filter by name or SKU..."
            aria-label="Filter products"
            className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] pl-9 pr-3 text-sm text-[#3A2A22] focus:border-[#1B2F6B] focus:outline-none"
          />
        </div>

        {!props.hideCategorySelect ? (
          <div className="md:col-span-3">
            <select
              value={props.selectedCategory}
              onChange={(e) => props.onCategoryChange(e.target.value as CategorySlug | "all")}
              aria-label="Filter by category"
              className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm text-[#3A2A22] focus:border-[#1B2F6B] focus:outline-none"
            >
              <option value="all">All Categories</option>
              {props.categories.map((c) => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
        ) : null}

        <div className={props.hideCategorySelect ? "md:col-span-5" : "md:col-span-3"}>
          <div className="flex h-11 items-center gap-3 border border-[#E6D8C5] bg-[#FBF5EC] px-3">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#1B2F6B]" />
            <span className="shrink-0 text-xs text-[#7A6A60]">Up to {formatINR(props.maxPrice)}</span>
            <input
              type="range"
              min={200}
              max={props.priceCap}
              step={50}
              value={props.maxPrice}
              onChange={(e) => props.onMaxPriceChange(Number(e.target.value))}
              aria-label="Maximum price"
              className="w-full accent-[#1B2F6B]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:col-span-2">
          <select
            value={props.sort}
            onChange={(e) => props.onSortChange(e.target.value)}
            aria-label="Sort products"
            className="h-11 min-w-0 flex-1 border border-[#E6D8C5] bg-[#FBF5EC] px-2.5 text-xs font-medium text-[#3A2A22] focus:border-[#1B2F6B] focus:outline-none"
          >
            <option value="serial">Catalogue Order</option>
            <option value="bestseller">Bestsellers</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <div className="flex shrink-0 border border-[#E6D8C5] bg-[#FBF5EC]">
            <button
              type="button"
              onClick={() => props.onLayoutChange("grid")}
              aria-label="Grid view"
              className={`flex h-11 w-10 items-center justify-center ${
                props.layout === "grid" ? "bg-[#1B2F6B] text-[#FBF5EC]" : "text-[#3A2A22]"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => props.onLayoutChange("list")}
              aria-label="List view"
              className={`flex h-11 w-10 items-center justify-center ${
                props.layout === "list" ? "bg-[#1B2F6B] text-[#FBF5EC]" : "text-[#3A2A22]"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-2">
          {TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => props.onTagChange(tag)}
              className={`min-h-[36px] border px-3 text-xs font-medium uppercase tracking-wider transition-colors ${
                props.selectedTag === tag
                  ? "border-[#1B2F6B] bg-[#1B2F6B] text-[#FBF5EC]"
                  : "border-[#E6D8C5] bg-[#FBF5EC] text-[#3A2A22] hover:border-[#1B2F6B]"
              }`}
            >
              {tag === "all" ? "All Tags" : tag}
            </button>
          ))}
        </div>
        <p className="text-xs text-[#7A6A60]">
          Showing <strong className="text-[#1B2F6B]">{props.resultCount}</strong> supplies
        </p>
      </div>
    </div>
  );
}
