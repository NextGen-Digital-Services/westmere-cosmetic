"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, PackageSearch, ArrowRight } from "lucide-react";

function OrderSuccessInner() {
  const params = useSearchParams();
  const orderNumber = params.get("order") ?? "SLN-DEMO";

  return (
    <div className="mx-auto max-w-xl border border-[#E6D8C5] bg-[#F3E6D3] p-8 text-center sm:p-10">
      <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#1B2F6B] text-[#F4DDA8]">
        <CheckCircle2 className="h-7 w-7" />
      </div>
      <p className="micro-label mt-5 text-[#C9707F]">Simulated Order Confirmed</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-[#1B2F6B]">
        Thank You for Your Order
      </h1>
      <p className="mt-3 text-sm text-[#3A2A22]">
        Reference Number: <strong className="text-[#1B2F6B]">{orderNumber}</strong>
      </p>
      <p className="mt-2 text-xs text-[#7A6A60]">
        Saved locally in browser storage. You can track its progress or manage its status in the Admin Orders module.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href={`/track-order?order=${encodeURIComponent(orderNumber)}`}
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]"
        >
          <PackageSearch className="h-4 w-4" /> Track Order
        </Link>
        <Link
          href="/shop"
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#1B2F6B] bg-[#FBF5EC] px-6 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B]"
        >
          Continue Shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <section className="bg-[#FBF5EC] px-4 py-16 sm:px-6">
      <Suspense fallback={<div className="text-center text-sm">Loading receipt...</div>}>
        <OrderSuccessInner />
      </Suspense>
    </section>
  );
}
