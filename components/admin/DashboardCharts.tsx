"use client";

import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useAdmin } from "@/lib/store/AdminProvider";
import { getAdminPalette } from "./AdminThemeTokens";
import { Category, Product } from "@/lib/types";

const COLORS = ["#1B2F6B", "#D9962B", "#C9707F", "#E8B4B8", "#7A6A60", "#F4DDA8", "#142456", "#3A2A22"];

const TREND_DATA = [
  { day: "Mon", sales: 4200 },
  { day: "Tue", sales: 3150 },
  { day: "Wed", sales: 5400 },
  { day: "Thu", sales: 4850 },
  { day: "Fri", sales: 6900 },
  { day: "Sat", sales: 8200 },
  { day: "Sun", sales: 3539 },
];

export function DashboardCharts({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const { darkMode } = useAdmin();
  const pal = getAdminPalette(darkMode);
  const axisColor = darkMode ? "#B5C4EC" : "#7A6A60";

  const catSplit = categories.map((cat) => ({
    name: cat.shortName,
    value: products.filter((p) => p.category === cat.slug).length,
  }));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className={`border p-5 lg:col-span-7 ${pal.card}`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className={`font-display text-lg font-medium ${pal.heading}`}>
            7-Day Simulated Sales Trend (₹)
          </h2>
          <span className="bg-[#F4DDA8] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#3A2A22]">
            Demo Metrics
          </span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TREND_DATA}>
              <XAxis dataKey="day" stroke={axisColor} fontSize={12} />
              <YAxis stroke={axisColor} fontSize={12} />
              <Tooltip />
              <Bar dataKey="sales" fill={darkMode ? "#D9962B" : "#1B2F6B"} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`border p-5 lg:col-span-5 ${pal.card}`}>
        <h2 className={`mb-4 font-display text-lg font-medium ${pal.heading}`}>
          Catalogue Split by Category
        </h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={catSplit}
                dataKey="value"
                nameKey="name"
                innerRadius={48}
                outerRadius={82}
                paddingAngle={2}
              >
                {catSplit.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
