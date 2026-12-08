"use client";

import React, { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { exportToCsv, formatINR } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminReportsPage() {
  const { darkMode } = useAdmin();
  const pal = getAdminPalette(darkMode);
  const [tab, setTab] = useState<"sales" | "products" | "customers" | "stock">("sales");
  const [fromDate, setFromDate] = useState("2026-11-01");
  const [toDate, setToDate] = useState("2026-12-31");

  const orders = useMemo(() => adminApi.getOrders(), []);
  const products = useMemo(() => adminApi.getProducts(), []);
  const customers = useMemo(() => adminApi.getCustomers(), []);

  const filteredOrders = orders.filter((o) => {
    const d = o.createdAt.slice(0, 10);
    return d >= fromDate && d <= toDate;
  });

  const exportCurrent = () => {
    if (tab === "sales") {
      exportToCsv(
        "sales-report.csv",
        ["Order", "Customer", "Date", "Status", "Total"],
        filteredOrders.map((o) => [o.orderNumber, o.customerName, o.createdAt.slice(0, 10), o.status, o.total])
      );
    } else if (tab === "products" || tab === "stock") {
      exportToCsv(
        "product-stock-report.csv",
        ["SKU", "Name", "Category", "Price", "Stock"],
        products.map((p) => [p.sku, p.name, p.category, p.price, p.stock])
      );
    } else {
      exportToCsv(
        "customer-report.csv",
        ["Name", "Salon", "City", "Orders", "Spent"],
        customers.map((c) => [c.name, c.salonName, c.city, c.totalOrders, c.totalSpent])
      );
    }
  };

  const chartData = filteredOrders.map((o) => ({
    name: o.orderNumber.slice(-4),
    total: o.total,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Analytics</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Reports & Exports</h1>
        </div>
        <button type="button" onClick={exportCurrent} className="inline-flex min-h-[42px] items-center gap-2 bg-[#D9962B] px-4 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className={`flex flex-wrap items-center justify-between gap-3 border p-4 ${pal.card}`}>
        <div className="flex flex-wrap gap-2">
          {(["sales", "products", "customers", "stock"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`min-h-[38px] border px-3 text-xs font-semibold uppercase ${
                tab === t ? "border-[#1B2F6B] bg-[#1B2F6B] text-[#FBF5EC]" : pal.border
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs">
          <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className={`h-9 border px-2 ${pal.input}`} />
          <span>to</span>
          <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className={`h-9 border px-2 ${pal.input}`} />
        </div>
      </div>

      <div className={`border p-5 ${pal.card}`}>
        <h2 className={`mb-4 font-display text-lg font-medium ${pal.heading}`}>Order Value Breakdown (₹)</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke={darkMode ? "#B5C4EC" : "#7A6A60"} fontSize={12} />
              <YAxis stroke={darkMode ? "#B5C4EC" : "#7A6A60"} fontSize={12} />
              <Tooltip />
              <Bar dataKey="total" fill="#D9962B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`divide-y border p-4 text-xs ${pal.card}`}>
        {tab === "sales" && filteredOrders.map((o) => (
          <div key={o.id} className="flex justify-between py-2.5">
            <span>{o.orderNumber} · {o.customerName}</span>
            <strong>{formatINR(o.total)}</strong>
          </div>
        ))}
        {(tab === "products" || tab === "stock") && products.slice(0, 12).map((p) => (
          <div key={p.id} className="flex justify-between py-2.5">
            <span>{p.sku} · {p.name}</span>
            <strong>{formatINR(p.price)} · {p.stock} left</strong>
          </div>
        ))}
        {tab === "customers" && customers.map((c) => (
          <div key={c.id} className="flex justify-between py-2.5">
            <span>{c.name} ({c.city})</span>
            <strong>{c.totalOrders} orders · {formatINR(c.totalSpent)}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
