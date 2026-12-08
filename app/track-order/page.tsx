"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PackageCheck, Search } from "lucide-react";
import { storeApi } from "@/lib/api/storeApi";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDateShort, formatINR } from "@/lib/utils/format";

const STEPS = ["Pending", "Confirmed", "Packed", "Shipped", "Delivered"] as const;

function TrackOrderInner() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("order") ?? "SLN-2026-1002");
  const [order, setOrder] = useState(() => storeApi.findOrderByNumber(params.get("order") ?? "SLN-2026-1002"));

  const lookup = (e: React.FormEvent) => {
    e.preventDefault();
    setOrder(storeApi.findOrderByNumber(query));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
      <SectionHeading
        eyebrow="Order Status"
        title="Track Your Salon Parcel"
        subtitle="Try demo orders SLN-2026-1001, SLN-2026-1002, SLN-2026-1003, or any order you just placed."
      />

      <form onSubmit={lookup} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-4 h-4 w-4 text-[#7A6A60]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Order Number (e.g. SLN-2026-1002)"
            className="h-12 w-full border border-[#E6D8C5] bg-[#F3E6D3] pl-10 pr-4 text-sm"
          />
        </div>
        <button
          type="submit"
          className="min-h-[48px] bg-[#1B2F6B] px-7 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]"
        >
          Track
        </button>
      </form>

      {!order ? (
        <div className="border border-[#E6D8C5] bg-[#F3E6D3] p-8 text-center text-sm text-[#7A6A60]">
          No order found matching <strong>{query}</strong>.
        </div>
      ) : (
        <div className="space-y-6 border border-[#E6D8C5] bg-[#F3E6D3] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6D8C5] pb-4">
            <div>
              <p className="micro-label text-[#C9707F]">{order.orderNumber}</p>
              <h2 className="font-display text-2xl text-[#1B2F6B]">Status: {order.status}</h2>
            </div>
            <div className="text-right text-xs text-[#7A6A60]">
              <p>Total: <strong className="text-[#1B2F6B]">{formatINR(order.total)}</strong></p>
              {order.trackingNumber ? <p>Tracking: {order.trackingNumber}</p> : null}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {STEPS.map((step, idx) => {
              const currentIdx = STEPS.indexOf(order.status as (typeof STEPS)[number]);
              const reached = currentIdx >= idx;
              return (
                <div
                  key={step}
                  className={`border p-3 text-center text-xs font-medium ${
                    reached
                      ? "border-[#1B2F6B] bg-[#1B2F6B] text-[#FBF5EC]"
                      : "border-[#E6D8C5] bg-[#FBF5EC] text-[#7A6A60]"
                  }`}
                >
                  <PackageCheck className="mx-auto mb-1 h-4 w-4" />
                  {step}
                </div>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-[#E6D8C5] pt-4">
            <p className="micro-label text-[#1B2F6B]">Timeline</p>
            {order.timeline.map((ev, i) => (
              <div key={i} className="flex items-center justify-between text-xs text-[#3A2A22]">
                <span><strong>{ev.status}:</strong> {ev.note}</span>
                <span className="text-[#7A6A60]">{formatDateShort(ev.timestamp)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <Suspense fallback={<div className="text-center text-sm">Loading tracker...</div>}>
        <TrackOrderInner />
      </Suspense>
    </section>
  );
}
