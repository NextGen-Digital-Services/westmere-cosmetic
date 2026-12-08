"use client";

import React, { useState } from "react";
import { Download, ArrowUpDown } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { InventoryAdjustment, Product } from "@/lib/types";
import { exportToCsv, formatDateShort } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminInventoryPage() {
  const { darkMode, session } = useAdmin();
  const { refreshCatalog, toast } = useStore();
  const pal = getAdminPalette(darkMode);

  const [products, setProducts] = useState<Product[]>(() => adminApi.getProducts());
  const [log, setLog] = useState<InventoryAdjustment[]>(() => adminApi.getInventoryLog());
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [type, setType] = useState<InventoryAdjustment["type"]>("Stock In");
  const [qty, setQty] = useState(5);
  const [reason, setReason] = useState("Restock batch");

  const applyAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    const delta = type === "Stock Out" ? -Math.abs(qty) : Math.abs(qty);
    const res = adminApi.adjustInventory(productId, delta, type, reason, session?.name);
    setProducts(res.products);
    setLog(res.log);
    refreshCatalog();
    toast("Stock Updated", `${type} applied.`, "success");
  };

  const handleExport = () => {
    exportToCsv(
      "salon-inventory.csv",
      ["SKU", "Product", "Stock", "Low Threshold", "Unit"],
      products.map((p) => [p.sku, p.name, p.stock, p.lowStockThreshold, p.unitLabel])
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Stock Control</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Inventory</h1>
        </div>
        <button type="button" onClick={handleExport} className={`inline-flex min-h-[42px] items-center gap-2 border px-4 text-xs font-semibold uppercase tracking-wider ${pal.border}`}>
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <form onSubmit={applyAdjustment} className={`grid grid-cols-1 gap-3 border p-4 md:grid-cols-5 ${pal.card}`}>
        <select value={productId} onChange={(e) => setProductId(e.target.value)} className={`h-11 border px-3 text-xs md:col-span-2 ${pal.input}`}>
          {products.map((p) => <option key={p.id} value={p.id}>{p.sku} — {p.name} ({p.stock})</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value as InventoryAdjustment["type"])} className={`h-11 border px-3 text-xs ${pal.input}`}>
          <option value="Stock In">Stock In (+)</option>
          <option value="Stock Out">Stock Out (-)</option>
          <option value="Audit">Audit (+)</option>
        </select>
        <input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value))} className={`h-11 border px-3 text-xs ${pal.input}`} />
        <button type="submit" className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#D9962B] px-4 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
          <ArrowUpDown className="h-4 w-4" /> Update Stock
        </button>
        <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason / Note" className={`h-10 border px-3 text-xs md:col-span-5 ${pal.input}`} />
      </form>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className={`border p-4 lg:col-span-7 ${pal.card}`}>
          <h2 className={`mb-3 font-display text-lg font-medium ${pal.heading}`}>Live Stock Levels</h2>
          <div className="max-h-96 divide-y divide-[#E6D8C5]/30 overflow-y-auto text-xs">
            {products.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-2.5">
                <span className="truncate pr-3">{p.sku} · {p.name}</span>
                <span className={`shrink-0 px-2 py-0.5 font-semibold ${p.stock <= p.lowStockThreshold ? "bg-[#C9707F] text-[#FBF5EC]" : "bg-[#F4DDA8] text-[#3A2A22]"}`}>
                  {p.stock} {p.unitLabel}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={`border p-4 lg:col-span-5 ${pal.card}`}>
          <h2 className={`mb-3 font-display text-lg font-medium ${pal.heading}`}>Adjustment Log</h2>
          <div className="max-h-96 space-y-2 overflow-y-auto text-xs">
            {log.map((entry) => (
              <div key={entry.id} className={`border p-3 ${pal.border}`}>
                <div className="flex justify-between font-semibold">
                  <span>{entry.sku} · {entry.type} ({entry.delta >= 0 ? `+${entry.delta}` : entry.delta})</span>
                  <span>{entry.previousStock} → {entry.newStock}</span>
                </div>
                <p className={`mt-1 ${pal.muted}`}>{entry.reason} · {formatDateShort(entry.timestamp)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
