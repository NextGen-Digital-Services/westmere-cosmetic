"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { PaymentGatewayConfig, ShippingZone } from "@/lib/types";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminShippingTaxPage() {
  const { darkMode, session } = useAdmin();
  const { refreshCatalog, toast } = useStore();
  const pal = getAdminPalette(darkMode);

  const [zones, setZones] = useState<ShippingZone[]>(() => adminApi.getShippingZones());
  const [config, setConfig] = useState<PaymentGatewayConfig>(() => adminApi.getPaymentConfig());
  const [zoneName, setZoneName] = useState("");
  const [regions, setRegions] = useState("");

  const saveAll = () => {
    adminApi.saveShippingZones(zones, session?.name);
    adminApi.savePaymentConfig(config, session?.name);
    refreshCatalog();
    toast("Shipping & Tax Saved", "Rates and free-shipping threshold updated.", "success");
  };

  const addZone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zoneName.trim()) return;
    setZones([
      ...zones,
      {
        id: `zone-${Date.now()}`,
        name: zoneName.trim(),
        regions: regions.trim() || "Custom Region",
        standardRate: 149,
        expressRate: 299,
        estimatedDays: "3–5 Business Days",
        active: true,
      },
    ]);
    setZoneName("");
    setRegions("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Logistics & GST</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Shipping & Tax</h1>
        </div>
        <button type="button" onClick={saveAll} className="min-h-[42px] bg-[#D9962B] px-5 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
          Save Configuration
        </button>
      </div>

      <div className={`grid grid-cols-1 gap-4 border p-5 text-xs sm:grid-cols-3 ${pal.card}`}>
        <div>
          <label className="mb-1 block font-semibold">Free Shipping Threshold (₹)</label>
          <input type="number" value={config.freeShippingThreshold} onChange={(e) => setConfig({ ...config, freeShippingThreshold: Number(e.target.value) })} className={`h-10 w-full border px-3 ${pal.input}`} />
        </div>
        <div>
          <label className="mb-1 block font-semibold">GST Rate (%)</label>
          <input type="number" value={config.gstPercent} onChange={(e) => setConfig({ ...config, gstPercent: Number(e.target.value) })} className={`h-10 w-full border px-3 ${pal.input}`} />
        </div>
        <label className="flex items-center gap-2 pt-5 font-semibold">
          <input type="checkbox" checked={config.gstEnabled} onChange={(e) => setConfig({ ...config, gstEnabled: e.target.checked })} />
          Apply GST Calculation at Checkout
        </label>
      </div>

      <form onSubmit={addZone} className={`grid grid-cols-1 gap-3 border p-4 sm:grid-cols-3 ${pal.card}`}>
        <input required value={zoneName} onChange={(e) => setZoneName(e.target.value)} placeholder="Zone Name" className={`h-10 border px-3 text-xs ${pal.input}`} />
        <input value={regions} onChange={(e) => setRegions(e.target.value)} placeholder="Regions / States" className={`h-10 border px-3 text-xs ${pal.input}`} />
        <button type="submit" className="inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-[#1B2F6B] text-xs font-semibold text-[#FBF5EC]">
          <Plus className="h-4 w-4" /> Add Zone
        </button>
      </form>

      <div className="space-y-3">
        {zones.map((z) => (
          <div key={z.id} className={`flex flex-wrap items-center justify-between gap-3 border p-4 text-xs ${pal.card}`}>
            <div>
              <p className="font-semibold">{z.name} ({z.estimatedDays})</p>
              <p className={pal.muted}>{z.regions}</p>
              <p className="mt-1">Standard ₹{z.standardRate} · Express ₹{z.expressRate}</p>
            </div>
            <button type="button" onClick={() => setZones(zones.filter((x) => x.id !== z.id))} aria-label="Remove zone" className={`border p-2 text-[#C9707F] ${pal.border}`}>
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
