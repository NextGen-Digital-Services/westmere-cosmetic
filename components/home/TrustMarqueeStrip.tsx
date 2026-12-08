"use client";

import React from "react";
import { Truck, ShieldCheck, RotateCcw, Boxes } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { formatINR } from "@/lib/utils/format";

export function TrustMarqueeStrip() {
  const { paymentConfig } = useStore();
  const badges = [
    { icon: Truck, label: `Free Shipping Above ${formatINR(paymentConfig.freeShippingThreshold)}` },
    { icon: ShieldCheck, label: "Simulated Safe Checkout · UPI / Card / COD" },
    { icon: RotateCcw, label: "7-Day Sealed Returns" },
    { icon: Boxes, label: "Bulk Salon & Parlour Quotes" },
  ];

  return (
    <section className="overflow-hidden border-b border-[#E6D8C5] bg-[#F3E6D3] py-4">
      <div className="animate-marquee-track items-center gap-10 px-4">
        {[...badges, ...badges].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex shrink-0 items-center gap-2.5 text-xs font-medium uppercase tracking-widest text-[#1B2F6B]">
              <Icon className="h-4 w-4 text-[#D9962B]" />
              <span>{item.label}</span>
              <span className="ml-6 text-[#C9707F]" aria-hidden="true">/</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
