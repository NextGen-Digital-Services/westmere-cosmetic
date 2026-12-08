"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowDown, Plus, Trash2 } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { Category, CategorySlug } from "@/lib/types";
import { slugify } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminCategoriesPage() {
  const { darkMode, session } = useAdmin();
  const { refreshCatalog, toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [categories, setCategories] = useState<Category[]>(() =>
    [...adminApi.getCategories()].sort((a, b) => a.sortOrder - b.sortOrder)
  );
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const persist = (next: Category[]) => {
    const normalized = next.map((c, idx) => ({ ...c, sortOrder: idx + 1 }));
    setCategories(normalized);
    adminApi.saveCategories(normalized, session?.name);
    refreshCatalog();
  };

  const addCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const item: Category = {
      id: `cat-${Date.now()}`,
      slug: slugify(name) as CategorySlug,
      name: name.trim(),
      shortName: name.trim().slice(0, 18),
      description: description.trim() || "Salon supply division.",
      image: image.trim(),
      sortOrder: categories.length + 1,
    };
    persist([...categories, item]);
    setName("");
    setDescription("");
    setImage("");
    toast("Category Added", item.name, "success");
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= categories.length) return;
    const copy = [...categories];
    const [removed] = copy.splice(idx, 1);
    copy.splice(target, 0, removed);
    persist(copy);
  };

  const remove = (id: string) => {
    if (!window.confirm("Remove this category?")) return;
    persist(categories.filter((c) => c.id !== id));
    toast("Removed", "Category deleted.");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="micro-label text-[#C9707F]">Taxonomy</p>
        <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Categories & Collections</h1>
      </div>

      <form onSubmit={addCategory} className={`grid grid-cols-1 gap-3 border p-4 md:grid-cols-4 ${pal.card}`}>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Category Name" className={`h-11 border px-3 text-xs ${pal.input}`} />
        <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short Description" className={`h-11 border px-3 text-xs ${pal.input}`} />
        <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Image path (/products/...)" className={`h-11 border px-3 text-xs ${pal.input}`} />
        <button type="submit" className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#D9962B] px-4 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
          <Plus className="h-4 w-4" /> Add Category
        </button>
      </form>

      <div className={`divide-y border ${pal.card}`}>
        {categories.map((cat, idx) => (
          <div key={cat.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-medium">{cat.sortOrder}. {cat.name}</p>
              <p className={pal.muted}>{cat.description}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => move(idx, -1)} aria-label="Move up" className={`border p-2 ${pal.border}`}><ArrowUp className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => move(idx, 1)} aria-label="Move down" className={`border p-2 ${pal.border}`}><ArrowDown className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => remove(cat.id)} aria-label="Delete" className={`border p-2 text-[#C9707F] ${pal.border}`}><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
