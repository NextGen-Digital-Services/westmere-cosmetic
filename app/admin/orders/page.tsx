"use client";

import React, { useMemo, useState } from "react";
import { Eye } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { Order, OrderStatus } from "@/lib/types";
import { formatDateShort, formatINR } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";
import { OrderDetailDrawer } from "@/components/admin/OrderDetailDrawer";

export default function AdminOrdersPage() {
  const { darkMode, session } = useAdmin();
  const { toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [orders, setOrders] = useState<Order[]>(() => adminApi.getOrders());
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  const handleUpdate = (orderId: string, status: OrderStatus, tracking?: string) => {
    const next = adminApi.updateOrderStatus(orderId, status, tracking, session?.name);
    setOrders(next);
    setActiveOrder(next.find((o) => o.id === orderId) ?? null);
    toast("Order Updated", `Marked ${status}`, "success");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Fulfilment</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Orders ({orders.length})</h1>
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={`h-10 border px-3 text-xs ${pal.input}`}>
          <option value="all">All Statuses</option>
          {["Pending", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled", "Returned"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className={`hidden overflow-x-auto border md:block ${pal.card}`}>
        <table className="w-full text-left text-xs">
          <thead className={`border-b ${pal.surface}`}>
            <tr>
              <th className="p-3">Order #</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Date</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Status</th>
              <th className="p-3">Total</th>
              <th className="p-3 text-right">Manage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6D8C5]/30">
            {filtered.map((o) => (
              <tr key={o.id} className={pal.rowHover}>
                <td className="p-3 font-semibold">{o.orderNumber}</td>
                <td className="p-3">{o.customerName}</td>
                <td className="p-3">{formatDateShort(o.createdAt)}</td>
                <td className="p-3">{o.paymentMethod} · {o.paymentStatus}</td>
                <td className="p-3"><span className="bg-[#F4DDA8] px-2 py-0.5 text-[10px] font-semibold text-[#3A2A22]">{o.status}</span></td>
                <td className="p-3 font-semibold">{formatINR(o.total)}</td>
                <td className="p-3 text-right">
                  <button type="button" onClick={() => setActiveOrder(o)} className="inline-flex items-center gap-1 bg-[#1B2F6B] px-3 py-1.5 text-[11px] text-[#FBF5EC]">
                    <Eye className="h-3.5 w-3.5" /> Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {filtered.map((o) => (
          <div key={o.id} className={`flex items-center justify-between border p-3 text-xs ${pal.card}`}>
            <div>
              <p className="font-semibold">{o.orderNumber} · {o.status}</p>
              <p className={pal.muted}>{o.customerName} · {formatINR(o.total)}</p>
            </div>
            <button type="button" onClick={() => setActiveOrder(o)} className="bg-[#1B2F6B] px-3 py-2 text-[#FBF5EC]">Open</button>
          </div>
        ))}
      </div>

      {activeOrder ? (
        <OrderDetailDrawer
          order={activeOrder}
          onClose={() => setActiveOrder(null)}
          onUpdateStatus={handleUpdate}
        />
      ) : null}
    </div>
  );
}
