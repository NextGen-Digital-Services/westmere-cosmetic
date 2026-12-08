"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { Coupon } from "@/lib/types";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminCouponsPage() {
  const { darkMode, session } = useAdmin();
  const { toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [coupons, setCoupons] = useState<Coupon[]>(() => adminApi.getCoupons());

  const [code, setCode] = useState("");
  const [type, setType] = useState<"percentage" | "flat">("percentage");
  const [value, setValue] = useState(10);
  const [minOrder, setMinOrder] = useState(1000);
  const [expiryDate, setExpiryDate] = useState("2027-06-30");
  const [bannerText, setBannerText] = useState("");

  const persist = (next: Coupon[]) => {
    setCoupons(next);
    adminApi.saveCoupons(next, session?.name);
  };

  const createCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const next: Coupon = {
      id: `cpn-${Date.now()}`,
      code: code.trim().toUpperCase(),
      type,
      value: Number(value),
      minOrder: Number(minOrder),
      usageLimit: 100,
      usedCount: 0,
      expiryDate,
      active: true,
      bannerText: bannerText.trim(),
    };
    persist([next, ...coupons]);
    setCode("");
    setBannerText("");
    toast("Coupon Created", next.code, "success");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="micro-label text-[#C9707F]">Promotions</p>
        <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Coupons & Offers</h1>
      </div>

      <form onSubmit={createCoupon} className={`grid grid-cols-1 gap-3 border p-4 md:grid-cols-6 ${pal.card}`}>
        <input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="CODE (e.g. WAX20)" className={`h-10 border px-3 text-xs uppercase ${pal.input}`} />
        <select value={type} onChange={(e) => setType(e.target.value as "percentage" | "flat")} className={`h-10 border px-3 text-xs ${pal.input}`}>
          <option value="percentage">Percentage (%)</option>
          <option value="flat">Flat (₹)</option>
        </select>
        <input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} placeholder="Value" className={`h-10 border px-3 text-xs ${pal.input}`} />
        <input type="number" value={minOrder} onChange={(e) => setMinOrder(Number(e.target.value))} placeholder="Min Order ₹" className={`h-10 border px-3 text-xs ${pal.input}`} />
        <input type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} className={`h-10 border px-3 text-xs ${pal.input}`} />
        <button type="submit" className="inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-[#D9962B] px-3 text-xs font-semibold text-[#1B2F6B]">
          <Plus className="h-4 w-4" /> Create
        </button>
        <input value={bannerText} onChange={(e) => setBannerText(e.target.value)} placeholder="Banner offer copy (optional)" className={`h-10 border px-3 text-xs md:col-span-6 ${pal.input}`} />
      </form>

      <div className={`divide-y border ${pal.card}`}>
        {coupons.map((c) => (
          <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 p-4 text-xs">
            <div>
              <p className="font-semibold">{c.code} · {c.type === "percentage" ? `${c.value}% OFF` : `₹${c.value} OFF`}</p>
              <p className={pal.muted}>Min ₹{c.minOrder} · Expires {c.expiryDate} · Used {c.usedCount}/{c.usageLimit}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => persist(coupons.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))}
                className={`px-3 py-1.5 font-semibold ${c.active ? "bg-[#F4DDA8] text-[#3A2A22]" : "bg-[#C9707F] text-[#FBF5EC]"}`}
              >
                {c.active ? "Active" : "Paused"}
              </button>
              <button
                type="button"
                onClick={() => persist(coupons.filter((x) => x.id !== c.id))}
                aria-label="Delete coupon"
                className={`border p-2 text-[#C9707F] ${pal.border}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
