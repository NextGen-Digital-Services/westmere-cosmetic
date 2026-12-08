"use client";

import React, { useMemo, useState } from "react";
import { Plus, Trash2, Edit3, Search } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { Product } from "@/lib/types";
import { formatINR } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";
import { ProductEditorDrawer } from "@/components/admin/ProductEditorDrawer";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

export default function AdminProductsPage() {
  const { darkMode, session } = useAdmin();
  const { refreshCatalog, toast } = useStore();
  const pal = getAdminPalette(darkMode);

  const [products, setProducts] = useState<Product[]>(() => adminApi.getProducts());
  const categories = useMemo(() => adminApi.getCategories(), []);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editing, setEditing] = useState<Product | null | "new">(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== "all" && p.category !== catFilter) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, search, catFilter]);

  const persist = (next: Product[]) => {
    setProducts(next);
    adminApi.saveProducts(next, session?.name);
    refreshCatalog();
  };

  const handleSave = (prod: Product) => {
    const exists = products.some((p) => p.id === prod.id);
    const next = exists ? products.map((p) => (p.id === prod.id ? prod : p)) : [prod, ...products];
    persist(next);
    setEditing(null);
    toast("Product Saved", prod.name, "success");
  };

  const bulkStatus = (status: "Active" | "Draft") => {
    persist(products.map((p) => (selectedIds.includes(p.id) ? { ...p, status } : p)));
    setSelectedIds([]);
    toast("Bulk Updated", `Set ${selectedIds.length} items to ${status}`, "success");
  };

  const deleteOne = (id: string) => {
    if (!window.confirm("Delete this product from local catalogue?")) return;
    persist(products.filter((p) => p.id !== id));
    toast("Deleted", "Product removed.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Catalogue · Demo Pricing</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Products ({products.length})</h1>
        </div>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex min-h-[42px] items-center gap-2 bg-[#D9962B] px-4 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]"
        >
          <Plus className="h-4 w-4" /> Add Product
        </button>
      </div>

      <div className={`flex flex-wrap items-center gap-3 border p-3 ${pal.card}`}>
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 opacity-60" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search SKU or name..." className={`h-10 w-full border pl-9 pr-3 text-xs ${pal.input}`} />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className={`h-10 border px-3 text-xs ${pal.input}`}>
          <option value="all">All Categories</option>
          {categories.map((c) => <option key={c.id} value={c.slug}>{c.shortName}</option>)}
        </select>
        {selectedIds.length > 0 ? (
          <div className="flex gap-2">
            <button type="button" onClick={() => bulkStatus("Active")} className="bg-[#1B2F6B] px-3 py-2 text-xs text-[#FBF5EC]">Set Active</button>
            <button type="button" onClick={() => bulkStatus("Draft")} className="bg-[#C9707F] px-3 py-2 text-xs text-[#FBF5EC]">Set Draft</button>
          </div>
        ) : null}
      </div>

      <div className={`hidden overflow-x-auto border md:block ${pal.card}`}>
        <table className="w-full text-left text-xs">
          <thead className={`border-b ${pal.surface}`}>
            <tr>
              <th className="p-3"><input type="checkbox" onChange={(e) => setSelectedIds(e.target.checked ? filtered.map((p) => p.id) : [])} /></th>
              <th className="p-3">Product</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Demo Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6D8C5]/30">
            {filtered.map((p) => (
              <tr key={p.id} className={pal.rowHover}>
                <td className="p-3"><input type="checkbox" checked={selectedIds.includes(p.id)} onChange={(e) => setSelectedIds((prev) => e.target.checked ? [...prev, p.id] : prev.filter((x) => x !== p.id))} /></td>
                <td className="flex items-center gap-2.5 p-3">
                  <div className="relative h-9 w-9 shrink-0 border border-[#E6D8C5] bg-[#F3E6D3]">
                    <ProductImageTile src={p.image} alt={p.name} sizes="36px" imageClassName="object-contain p-0.5" />
                  </div>
                  <span className="font-medium">{p.name}</span>
                </td>
                <td className="p-3">{p.sku}</td>
                <td className="p-3">{formatINR(p.price)} <span className={`line-through ${pal.muted}`}>{formatINR(p.mrp)}</span></td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3"><span className={`px-2 py-0.5 text-[10px] font-semibold ${p.status === "Active" ? "bg-[#F4DDA8] text-[#3A2A22]" : "bg-[#C9707F] text-[#FBF5EC]"}`}>{p.status}</span></td>
                <td className="p-3 text-right">
                  <button type="button" onClick={() => setEditing(p)} aria-label="Edit" className="mr-2 p-1.5 hover:text-[#D9962B]"><Edit3 className="h-4 w-4" /></button>
                  <button type="button" onClick={() => deleteOne(p.id)} aria-label="Delete" className="p-1.5 hover:text-[#C9707F]"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {filtered.map((p) => (
          <div key={p.id} className={`flex items-center justify-between border p-3 text-xs ${pal.card}`}>
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className={pal.muted}>{p.sku} · {formatINR(p.price)} · Stock {p.stock}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setEditing(p)} className="border p-2"><Edit3 className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => deleteOne(p.id)} className="border p-2"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>

      {editing ? (
        <ProductEditorDrawer
          product={editing === "new" ? null : editing}
          categories={categories}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      ) : null}
    </div>
  );
}
