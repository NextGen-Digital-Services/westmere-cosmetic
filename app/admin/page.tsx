"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { IndianRupee, ShoppingCart, Users, AlertTriangle, Plus, FileSpreadsheet } from "lucide-react";
import { useAdmin } from "@/lib/store/AdminProvider";
import { adminApi } from "@/lib/api/adminApi";
import { formatDateShort, formatINR } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";
import { DashboardCharts } from "@/components/admin/DashboardCharts";

export default function AdminDashboardPage() {
  const { darkMode } = useAdmin();
  const pal = getAdminPalette(darkMode);

  const products = useMemo(() => adminApi.getProducts(), []);
  const categories = useMemo(() => adminApi.getCategories(), []);
  const orders = useMemo(() => adminApi.getOrders(), []);
  const customers = useMemo(() => adminApi.getCustomers(), []);

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const lowStock = products.filter((p) => p.stock <= p.lowStockThreshold);
  const topProducts = products.filter((p) => p.bestseller).slice(0, 5);

  const stats = [
    { label: "Total Revenue (Demo)", value: formatINR(totalRevenue), icon: IndianRupee },
    { label: "Orders", value: String(orders.length), icon: ShoppingCart },
    { label: "Customers", value: String(customers.length), icon: Users },
    { label: "Low-Stock Alerts", value: String(lowStock.length), icon: AlertTriangle },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="micro-label text-[#C9707F]">Overview</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Dashboard</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/products" className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#D9962B] px-4 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
            <Plus className="h-4 w-4" /> Manage Products
          </Link>
          <Link href="/admin/reports" className={`inline-flex min-h-[40px] items-center gap-1.5 border px-4 text-xs font-semibold uppercase tracking-wider ${pal.border}`}>
            <FileSpreadsheet className="h-4 w-4" /> Export Reports
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`border p-5 ${pal.card}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs ${pal.muted}`}>{s.label}</span>
                <Icon className="h-4 w-4 text-[#D9962B]" />
              </div>
              <p className={`mt-2 font-display text-2xl font-semibold ${pal.heading}`}>{s.value}</p>
            </div>
          );
        })}
      </div>

      <DashboardCharts products={products} categories={categories} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className={`border p-5 lg:col-span-7 ${pal.card}`}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className={`font-display text-lg font-medium ${pal.heading}`}>Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs text-[#D9962B] underline">View All</Link>
          </div>
          <div className="divide-y divide-[#E6D8C5]/30">
            {orders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between py-2.5 text-xs">
                <div>
                  <p className="font-semibold">{o.orderNumber} · {o.customerName}</p>
                  <p className={pal.muted}>{formatDateShort(o.createdAt)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-[#F4DDA8] px-2 py-0.5 text-[11px] font-medium text-[#3A2A22]">{o.status}</span>
                  <span className="font-semibold">{formatINR(o.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`border p-5 lg:col-span-5 ${pal.card}`}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className={`font-display text-lg font-medium ${pal.heading}`}>Low Stock & Top SKUs</h2>
            <Link href="/admin/inventory" className="text-xs text-[#D9962B] underline">Restock</Link>
          </div>
          <div className="space-y-2 text-xs">
            {lowStock.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center justify-between border border-[#C9707F]/40 px-3 py-2">
                <span className="truncate pr-2">{p.name}</span>
                <span className="shrink-0 font-semibold text-[#C9707F]">{p.stock} left</span>
              </div>
            ))}
            {topProducts.slice(0, 2).map((p) => (
              <div key={p.id} className={`flex items-center justify-between border px-3 py-2 ${pal.border}`}>
                <span className="truncate pr-2">Top: {p.name}</span>
                <span className="shrink-0 font-semibold">{formatINR(p.price)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
