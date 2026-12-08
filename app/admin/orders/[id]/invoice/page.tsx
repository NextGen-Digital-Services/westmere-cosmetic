"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Printer, ArrowLeft } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { formatDateShort, formatINR } from "@/lib/utils/format";

export default function PrintableInvoicePage() {
  const params = useParams<{ id: string }>();
  const order = adminApi.getOrders().find((o) => o.id === params?.id);
  const settings = adminApi.getSettings();

  if (!order) return <div className="p-8 text-sm">Order not found.</div>;

  return (
    <div className="mx-auto max-w-3xl bg-[#FFFFFF] p-8 text-[#1B1B19]">
      <div className="no-print mb-6 flex items-center justify-between">
        <Link href="/admin/orders" className="inline-flex items-center gap-1 text-xs text-[#1B2F6B] underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Orders
        </Link>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 bg-[#1B2F6B] px-4 py-2 text-xs font-semibold text-[#FBF5EC]">
          <Printer className="h-4 w-4" /> Print / Save PDF
        </button>
      </div>

      <div className="border border-[#E6D8C5] p-8">
        <div className="flex justify-between border-b border-[#E6D8C5] pb-6">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#1B2F6B]">{settings.brandName}</h1>
            <p className="mt-1 text-xs text-[#7A6A60]">{settings.address}</p>
            <p className="text-xs text-[#7A6A60]">{settings.email} · {settings.phone}</p>
          </div>
          <div className="text-right text-xs">
            <p className="font-semibold uppercase tracking-wider text-[#1B2F6B]">Tax Invoice (Demo)</p>
            <p className="mt-1">Order: {order.orderNumber}</p>
            <p>Date: {formatDateShort(order.createdAt)}</p>
          </div>
        </div>

        <div className="my-6 text-xs">
          <p className="font-semibold uppercase text-[#7A6A60]">Bill & Ship To</p>
          <p className="mt-1 font-medium">{order.shippingAddress.salonName ?? order.customerName}</p>
          <p>{order.shippingAddress.line1}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
        </div>

        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-y border-[#E6D8C5] bg-[#FBF5EC]">
              <th className="py-2">SKU</th>
              <th className="py-2">Description</th>
              <th className="py-2 text-right">Qty</th>
              <th className="py-2 text-right">Rate</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6D8C5]">
            {order.items.map((item, i) => (
              <tr key={i}>
                <td className="py-2.5">{item.sku}</td>
                <td className="py-2.5">{item.name}</td>
                <td className="py-2.5 text-right">{item.quantity}</td>
                <td className="py-2.5 text-right">{formatINR(item.price)}</td>
                <td className="py-2.5 text-right">{formatINR(item.price * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 flex justify-end">
          <dl className="w-64 space-y-1.5 text-xs">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(order.subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Discount</dt><dd>-{formatINR(order.discount)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{formatINR(order.shippingFee)}</dd></div>
            <div className="flex justify-between"><dt>GST</dt><dd>{formatINR(order.taxAmount)}</dd></div>
            <div className="flex justify-between border-t border-[#E6D8C5] pt-2 text-sm font-bold text-[#1B2F6B]">
              <dt>Grand Total</dt><dd>{formatINR(order.total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
