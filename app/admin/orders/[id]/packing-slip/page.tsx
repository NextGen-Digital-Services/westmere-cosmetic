"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Printer, ArrowLeft } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";

export default function PackingSlipPage() {
  const params = useParams<{ id: string }>();
  const order = adminApi.getOrders().find((o) => o.id === params?.id);
  const settings = adminApi.getSettings();

  if (!order) return <div className="p-8 text-sm">Order not found.</div>;

  return (
    <div className="mx-auto max-w-2xl bg-[#FFFFFF] p-8 text-[#1B1B19]">
      <div className="no-print mb-6 flex items-center justify-between">
        <Link href="/admin/orders" className="inline-flex items-center gap-1 text-xs text-[#1B2F6B] underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Orders
        </Link>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 bg-[#1B2F6B] px-4 py-2 text-xs font-semibold text-[#FBF5EC]">
          <Printer className="h-4 w-4" /> Print Packing Slip
        </button>
      </div>

      <div className="border-2 border-[#1B2F6B] p-6">
        <div className="flex justify-between border-b border-[#E6D8C5] pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#1B2F6B]">Packing Slip</p>
            <h1 className="font-display text-2xl">{order.orderNumber}</h1>
          </div>
          <div className="text-right text-xs">
            <p className="font-semibold">{settings.brandName}</p>
            <p>{order.deliveryMethod} Dispatch</p>
          </div>
        </div>

        <div className="my-4 text-xs">
          <p className="font-semibold">Deliver To:</p>
          <p>{order.shippingAddress.fullName} ({order.shippingAddress.phone})</p>
          <p>{order.shippingAddress.line1}, {order.shippingAddress.city} - {order.shippingAddress.pincode}</p>
        </div>

        <table className="w-full border-t border-[#E6D8C5] text-left text-xs">
          <thead>
            <tr className="border-b border-[#E6D8C5]">
              <th className="py-2">Packed</th>
              <th className="py-2">SKU</th>
              <th className="py-2">Item</th>
              <th className="py-2 text-right">Qty</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6D8C5]">
            {order.items.map((item, i) => (
              <tr key={i}>
                <td className="py-2">[ ]</td>
                <td className="py-2">{item.sku}</td>
                <td className="py-2">{item.name}</td>
                <td className="py-2 text-right font-semibold">{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
