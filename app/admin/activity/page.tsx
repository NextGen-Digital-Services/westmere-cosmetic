"use client";

import React, { useState } from "react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { formatDateShort } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminActivityPage() {
  const { darkMode } = useAdmin();
  const pal = getAdminPalette(darkMode);
  const logs = adminApi.getActivityLog();
  const [filter, setFilter] = useState("");

  const visible = logs.filter((l) => {
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return (
      l.module.toLowerCase().includes(q) ||
      l.action.toLowerCase().includes(q) ||
      l.detail.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Audit Trail</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Activity Log</h1>
        </div>
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter module or action..."
          className={`h-10 w-64 border px-3 text-xs ${pal.input}`}
        />
      </div>

      <div className={`divide-y border ${pal.card}`}>
        {visible.map((entry) => (
          <div key={entry.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
            <div>
              <span className="mr-2 bg-[#F4DDA8] px-2 py-0.5 text-[10px] font-semibold text-[#3A2A22]">
                {entry.module}
              </span>
              <strong>{entry.action}</strong> — {entry.detail}
            </div>
            <span className={pal.muted}>
              {entry.actor} · {formatDateShort(entry.timestamp)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
