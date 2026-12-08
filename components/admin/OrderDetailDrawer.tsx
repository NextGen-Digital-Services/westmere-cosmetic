"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Printer, FileText } from "lucide-react";
import { Order, OrderStatus } from "@/lib/types";
import { formatDateShort, formatINR } from "@/lib/utils/format";
import { useAdmin } from "@/lib/store/AdminProvider";
import { getAdminPalette } from "./AdminThemeTokens";

const STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Returned",
];

export function OrderDetailDrawer({
  order,
  onClose,
  onUpdateStatus,
}: {
  order: Order;
  onClose: () => void;
  onUpdateStatus: (orderId: string, status: OrderStatus, tracking?: string) => void;
}) {
  const { darkMode } = useAdmin();
  const pal = getAdminPalette(darkMode);
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [tracking, setTracking] = useState(order.trackingNumber ?? "");

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-black/50" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`h-full w-full max-w-lg space-y-5 overflow-y-auto border-l p-6 ${pal.surface}`}
      >
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <p className="micro-label text-[#C9707F]">{order.orderNumber}</p>
            <h2 className={`font-display text-2xl ${pal.heading}`}>{order.customerName}</h2>
          </div>
          <button type="button" onClick={onClose} className="p-2"><X className="h-4 w-4" /></button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href={`/admin/orders/${order.id}/invoice`} className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#D9962B] px-3 text-xs font-semibold text-[#1B2F6B]">
            <Printer className="h-3.5 w-3.5" /> Printable Invoice
          </Link>
          <Link href={`/admin/orders/${order.id}/packing-slip`} className={`inline-flex min-h-[40px] items-center gap-1.5 border px-3 text-xs font-semibold ${pal.border}`}>
            <FileText className="h-3.5 w-3.5" /> Packing Slip
          </Link>
        </div>

        <div className={`space-y-3 border p-4 text-xs ${pal.card}`}>
          <p className="font-semibold">Status & Tracking Workflow</p>
          <select value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)} className={`h-10 w-full border px-3 ${pal.input}`}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <input value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="Tracking Number (optional)" className={`h-10 w-full border px-3 ${pal.input}`} />
          <button
            type="button"
            onClick={() => onUpdateStatus(order.id, status, tracking)}
            className="min-h-[40px] w-full bg-[#1B2F6B] text-xs font-semibold uppercase tracking-wider text-[#FBF5EC]"
          >
            Update Order Status
          </button>
        </div>

        <div className={`space-y-2 border p-4 text-xs ${pal.card}`}>
          <p className="font-semibold">Line Items</p>
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between">
              <span>{item.name} × {item.quantity}</span>
              <span>{formatINR(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t pt-2 font-semibold">
            <span>Total ({order.paymentMethod})</span>
            <span>{formatINR(order.total)}</span>
          </div>
        </div>

        <div className={`space-y-2 border p-4 text-xs ${pal.card}`}>
          <p className="font-semibold">Shipping Address</p>
          <p>{order.shippingAddress.salonName ?? order.customerName}</p>
          <p>{order.shippingAddress.line1}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
          <p className={pal.muted}>{order.customerPhone} · {order.customerEmail}</p>
          <p className={pal.muted}>Placed: {formatDateShort(order.createdAt)}</p>
        </div>
      </div>
    </div>
  );
}
