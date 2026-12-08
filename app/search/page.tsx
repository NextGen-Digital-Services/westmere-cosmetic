"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";

function SearchResultsInner() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const { products } = useStore();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.filter((p) => p.status === "Active");
    return products.filter(
      (p) =>
        p.status === "Active" &&
        (p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q))
    );
  }, [products, query]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
      <SectionHeading
        eyebrow="Catalogue Search"
        title={query ? `Results for "${query}"` : "Search Salon Supplies"}
        subtitle={`${results.length} matching products found`}
      />

      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#7A6A60]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search waxing, bridal facial, scissors, SKU..."
          aria-label="Search supplies"
          className="h-12 w-full border border-[#E6D8C5] bg-[#F3E6D3] pl-10 pr-4 text-sm focus:border-[#1B2F6B] focus:bg-[#FBF5EC] focus:outline-none"
        />
      </div>

      {results.length === 0 ? (
        <div className="border border-[#E6D8C5] bg-[#F3E6D3] p-10 text-center text-sm text-[#7A6A60]">
          No supplies matched your search query. Try searching &ldquo;wax&rdquo;, &ldquo;facial&rdquo;, or &ldquo;bag&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10 text-sm">Loading search...</div>}>
        <SearchResultsInner />
      </Suspense>
    </section>
  );
}
