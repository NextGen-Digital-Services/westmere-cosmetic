"use client";

import React, { useState } from "react";
import { ShieldAlert } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { PaymentGatewayConfig } from "@/lib/types";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminPaymentsPage() {
  const { darkMode, session } = useAdmin();
  const { refreshCatalog, toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [config, setConfig] = useState<PaymentGatewayConfig>(() => adminApi.getPaymentConfig());

  const save = () => {
    adminApi.savePaymentConfig(config, session?.name);
    refreshCatalog();
    toast("Payment Settings Saved", "Simulated payment options updated.", "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Simulated Gateways</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Payments</h1>
        </div>
        <button type="button" onClick={save} className="min-h-[42px] bg-[#D9962B] px-5 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
          Save Payment Rules
        </button>
      </div>

      <div className="flex items-start gap-3 border border-[#D9962B] bg-[#F4DDA8] p-4 text-xs text-[#3A2A22]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2F6B]" />
        <p>Frontend-only simulation: toggles control which simulated options display on the Checkout page.</p>
      </div>

      <div className={`space-y-4 border p-6 text-sm ${pal.card}`}>
        <label className="flex items-center justify-between">
          <span>UPI Instant Pay (Simulated)</span>
          <input type="checkbox" checked={config.upiEnabled} onChange={(e) => setConfig({ ...config, upiEnabled: e.target.checked })} />
        </label>
        <label className="flex items-center justify-between">
          <span>Credit / Debit Card (Simulated)</span>
          <input type="checkbox" checked={config.cardEnabled} onChange={(e) => setConfig({ ...config, cardEnabled: e.target.checked })} />
        </label>
        <label className="flex items-center justify-between">
          <span>Cash on Delivery (COD)</span>
          <input type="checkbox" checked={config.codEnabled} onChange={(e) => setConfig({ ...config, codEnabled: e.target.checked })} />
        </label>
        <div className="grid grid-cols-1 gap-4 border-t pt-4 text-xs sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-semibold">COD Handling Fee (₹)</label>
            <input type="number" value={config.codFee} onChange={(e) => setConfig({ ...config, codFee: Number(e.target.value) })} className={`h-10 w-full border px-3 ${pal.input}`} />
          </div>
          <div>
            <label className="mb-1 block font-semibold">COD Max Order Cap (₹)</label>
            <input type="number" value={config.codMaxOrder} onChange={(e) => setConfig({ ...config, codMaxOrder: Number(e.target.value) })} className={`h-10 w-full border px-3 ${pal.input}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
