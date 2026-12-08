"use client";

import React, { useState } from "react";
import { X, Upload } from "lucide-react";
import { Category, Product, SubTag } from "@/lib/types";
import { slugify } from "@/lib/utils/format";
import { useAdmin } from "@/lib/store/AdminProvider";
import { getAdminPalette } from "./AdminThemeTokens";

interface ProductEditorDrawerProps {
  product: Product | null;
  categories: Category[];
  onClose: () => void;
  onSave: (prod: Product) => void;
}

const ALL_TAGS: SubTag[] = ["Bridal", "Professional", "Bestseller", "New"];

export function ProductEditorDrawer({ product, categories, onClose, onSave }: ProductEditorDrawerProps) {
  const { darkMode } = useAdmin();
  const pal = getAdminPalette(darkMode);
  const [name, setName] = useState(product?.name ?? "");
  const [sku, setSku] = useState(product?.sku ?? `SLN-${Math.floor(100 + Math.random() * 899)}`);
  const [category, setCategory] = useState(product?.category ?? categories[0]?.slug ?? "salon-bags-organizers");
  const [mrp, setMrp] = useState(product?.mrp ?? 999);
  const [price, setPrice] = useState(product?.price ?? 799);
  const [stock, setStock] = useState(product?.stock ?? 5);
  const [unitLabel, setUnitLabel] = useState(product?.unitLabel ?? "1 Unit");
  const [status, setStatus] = useState<"Active" | "Draft">(product?.status ?? "Active");
  const [featured, setFeatured] = useState(product?.featured ?? false);
  const [bestseller, setBestseller] = useState(product?.bestseller ?? false);
  const [tags, setTags] = useState<SubTag[]>(product?.tags ?? ["Professional"]);
  const [shortDescription, setShortDescription] = useState(product?.shortDescription ?? "");
  const [image, setImage] = useState(product?.image ?? "");
  const [seoTitle, setSeoTitle] = useState(product?.seoTitle ?? "");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: product?.id ?? `prod-${Date.now()}`,
      serial: product?.serial ?? 99,
      sku: sku.trim(),
      slug: product?.slug ?? slugify(name),
      name: name.trim(),
      shortDescription: shortDescription.trim() || `${name.trim()} for salon use.`,
      description: product?.description ?? (shortDescription.trim() || `${name.trim()} for salon use.`),
      category,
      tags,
      mrp: Number(mrp),
      price: Number(price),
      stock: Number(stock),
      lowStockThreshold: product?.lowStockThreshold ?? 2,
      image,
      gallery: image ? [image] : [],
      status,
      featured,
      bestseller,
      variants: product?.variants ?? [{ id: `var-${Date.now()}`, label: unitLabel, skuSuffix: "STD", priceDelta: 0, stock: Number(stock) }],
      specs: product?.specs ?? [{ label: "Unit", value: unitLabel }],
      seoTitle: seoTitle.trim() || name.trim(),
      seoDescription: shortDescription.trim(),
      unitLabel,
      createdAt: product?.createdAt ?? new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-black/50" onClick={onClose}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className={`h-full w-full max-w-lg space-y-3 overflow-y-auto border-l p-6 ${pal.surface}`}>
        <div className="flex items-center justify-between border-b pb-3">
          <h2 className={`font-display text-2xl ${pal.heading}`}>{product ? "Edit Product" : "Add Product"}</h2>
          <button type="button" onClick={onClose} className="p-2"><X className="h-4 w-4" /></button>
        </div>
        <p className="bg-[#F4DDA8] px-3 py-1.5 text-xs font-medium text-[#3A2A22]">Demo pricing active — INR MRP & selling prices editable locally.</p>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Product Title" className={`h-10 w-full border px-3 text-sm ${pal.input}`} />
        <div className="grid grid-cols-2 gap-3">
          <input required value={sku} onChange={(e) => setSku(e.target.value)} placeholder="SKU" className={`h-10 border px-3 text-sm ${pal.input}`} />
          <select value={category} onChange={(e) => setCategory(e.target.value as Product["category"])} className={`h-10 border px-3 text-sm ${pal.input}`}>
            {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-3 gap-3 text-[11px]">
          <label>MRP (₹)<input type="number" required value={mrp} onChange={(e) => setMrp(Number(e.target.value))} className={`mt-1 h-10 w-full border px-2 text-sm ${pal.input}`} /></label>
          <label>Price (₹)<input type="number" required value={price} onChange={(e) => setPrice(Number(e.target.value))} className={`mt-1 h-10 w-full border px-2 text-sm ${pal.input}`} /></label>
          <label>Stock<input type="number" required value={stock} onChange={(e) => setStock(Number(e.target.value))} className={`mt-1 h-10 w-full border px-2 text-sm ${pal.input}`} /></label>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input value={unitLabel} onChange={(e) => setUnitLabel(e.target.value)} placeholder="Unit Label" className={`h-10 border px-3 text-sm ${pal.input}`} />
          <select value={status} onChange={(e) => setStatus(e.target.value as "Active" | "Draft")} className={`h-10 border px-3 text-sm ${pal.input}`}>
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          {ALL_TAGS.map((t) => (
            <button key={t} type="button" onClick={() => setTags((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))} className={`border px-2.5 py-1 text-xs ${tags.includes(t) ? "border-[#D9962B] bg-[#D9962B] text-[#1B2F6B]" : pal.border}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="flex gap-4 text-xs">
          <label className="flex items-center gap-2"><input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} /> Featured</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={bestseller} onChange={(e) => setBestseller(e.target.checked)} /> Bestseller</label>
        </div>
        <div>
          <label className="mb-1 flex items-center gap-2 text-xs"><Upload className="h-3.5 w-3.5" /> Image Path or Upload Preview</label>
          <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="/products/... or upload" className={`mb-2 h-10 w-full border px-3 text-xs ${pal.input}`} />
          <input type="file" accept="image/*" onChange={handleImageUpload} className="text-xs" />
        </div>
        <textarea rows={2} value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} placeholder="Short Description" className={`w-full border p-2.5 text-sm ${pal.input}`} />
        <input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder="SEO Title" className={`h-10 w-full border px-3 text-xs ${pal.input}`} />
        <button type="submit" className="min-h-[44px] w-full bg-[#D9962B] text-xs font-semibold uppercase tracking-widest text-[#1B2F6B]">Save Product</button>
      </form>
    </div>
  );
}
