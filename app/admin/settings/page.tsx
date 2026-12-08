"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { clearAllDemoStorage } from "@/lib/api/storage";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { StoreSettings } from "@/lib/types";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

const SWATCHES = [
  { name: "Beach Ivory", hex: "#FBF5EC" },
  { name: "Shell Sand", hex: "#F3E6D3" },
  { name: "Blush Rose", hex: "#E8B4B8" },
  { name: "Italian Royal", hex: "#1B2F6B" },
  { name: "Honey Gold", hex: "#D9962B" },
];

export default function AdminSettingsPage() {
  const { darkMode, session } = useAdmin();
  const { refreshCatalog, toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [settings, setSettings] = useState<StoreSettings>(() => adminApi.getSettings());

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    adminApi.saveSettings(settings, session?.name);
    refreshCatalog();
    toast("Settings Saved", "Brand configuration updated locally.", "success");
  };

  const handleReset = () => {
    if (!window.confirm("Reset all demo data (products, orders, CMS, cart) to seeded defaults?")) return;
    clearAllDemoStorage();
    window.location.reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Brand & Storefront</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Settings</h1>
        </div>
        <button type="button" onClick={handleReset} className={`inline-flex min-h-[40px] items-center gap-1.5 border px-3 text-xs ${pal.border}`}>
          <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
        </button>
      </div>

      <div className={`border p-4 ${pal.card}`}>
        <p className="mb-3 text-xs font-semibold">Theme Palette Preview (Solid Flat Tokens)</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {SWATCHES.map((s) => (
            <div key={s.name} className={`border p-2 text-xs ${pal.border}`}>
              <div className="h-8 w-full border border-[#E6D8C5]" style={{ backgroundColor: s.hex }} />
              <p className="mt-1.5 font-medium">{s.name}</p>
              <p className={pal.muted}>{s.hex}</p>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={save} className={`space-y-4 border p-6 text-xs ${pal.card}`}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-semibold">Brand Name</label>
            <input value={settings.brandName} onChange={(e) => setSettings({ ...settings, brandName: e.target.value })} className={`h-10 w-full border px-3 ${pal.input}`} />
          </div>
          <div>
            <label className="mb-1 block font-semibold">Tagline</label>
            <input value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} className={`h-10 w-full border px-3 ${pal.input}`} />
          </div>
          <div>
            <label className="mb-1 block font-semibold">Phone</label>
            <input value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} className={`h-10 w-full border px-3 ${pal.input}`} />
          </div>
          <div>
            <label className="mb-1 block font-semibold">WhatsApp Number</label>
            <input value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} className={`h-10 w-full border px-3 ${pal.input}`} />
          </div>
          <div>
            <label className="mb-1 block font-semibold">Email</label>
            <input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className={`h-10 w-full border px-3 ${pal.input}`} />
          </div>
          <div>
            <label className="mb-1 block font-semibold">Address</label>
            <input value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} className={`h-10 w-full border px-3 ${pal.input}`} />
          </div>
        </div>
        <label className="flex items-center gap-2 font-semibold">
          <input type="checkbox" checked={settings.maintenanceMode} onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })} />
          Maintenance Mode Flag
        </label>
        <button type="submit" className="min-h-[44px] bg-[#D9962B] px-6 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B]">
          Save Store Settings
        </button>
      </form>
    </div>
  );
}
