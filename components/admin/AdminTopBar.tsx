"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Menu, Search, Bell, Sun, Moon, LogOut } from "lucide-react";
import { useAdmin } from "@/lib/store/AdminProvider";
import { adminApi } from "@/lib/api/adminApi";
import { AdminRole } from "@/lib/types";
import { getAdminPalette } from "./AdminThemeTokens";

export function AdminTopBar({ onOpenMobileMenu }: { onOpenMobileMenu: () => void }) {
  const { session, darkMode, toggleDarkMode, logoutAdmin, switchRolePreview } = useAdmin();
  const pal = getAdminPalette(darkMode);
  const [query, setQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  const quickHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const prods = adminApi
      .getProducts()
      .filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q))
      .slice(0, 3)
      .map((p) => ({ label: `Product: ${p.name}`, href: "/admin/products" }));
    const ords = adminApi
      .getOrders()
      .filter((o) => o.orderNumber.toLowerCase().includes(q))
      .slice(0, 2)
      .map((o) => ({ label: `Order: ${o.orderNumber}`, href: "/admin/orders" }));
    return [...prods, ...ords];
  }, [query]);

  const lowStockCount = adminApi.getProducts().filter((p) => p.stock <= p.lowStockThreshold).length;

  return (
    <header className={`no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b px-4 ${pal.surface}`}>
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open admin menu"
          className={`flex h-10 w-10 items-center justify-center border lg:hidden ${pal.border}`}
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 opacity-60" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Global search SKU, product, order..."
            className={`h-10 w-full border pl-9 pr-3 text-xs focus:outline-none ${pal.input}`}
          />
          {quickHits.length > 0 ? (
            <div className={`absolute left-0 right-0 top-full mt-1 border p-1 ${pal.card}`}>
              {quickHits.map((hit, i) => (
                <Link
                  key={i}
                  href={hit.href}
                  onClick={() => setQuery("")}
                  className={`block px-3 py-2 text-xs ${pal.rowHover}`}
                >
                  {hit.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <select
          value={session?.role ?? "Owner"}
          onChange={(e) => switchRolePreview(e.target.value as AdminRole)}
          aria-label="Switch admin role preview"
          className={`hidden h-10 border px-2.5 text-xs sm:block ${pal.input}`}
        >
          <option value="Owner">Role: Owner</option>
          <option value="Operations">Role: Operations</option>
          <option value="Catalog Editor">Role: Catalog</option>
          <option value="Support">Role: Support</option>
        </select>

        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
            className={`relative flex h-10 w-10 items-center justify-center border ${pal.border}`}
          >
            <Bell className="h-4 w-4" />
            {lowStockCount > 0 ? (
              <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center bg-[#C9707F] px-1 text-[9px] font-bold text-[#FBF5EC]">
                {lowStockCount}
              </span>
            ) : null}
          </button>
          {notifOpen ? (
            <div className={`absolute right-0 top-full mt-1 w-64 border p-3 text-xs ${pal.card}`}>
              <p className="font-semibold">Stock Alerts</p>
              <p className={`mt-1 ${pal.muted}`}>{lowStockCount} SKUs are at or below low-stock threshold.</p>
              <Link href="/admin/inventory" onClick={() => setNotifOpen(false)} className="mt-2 inline-block text-[#D9962B] underline">
                Open Inventory →
              </Link>
            </div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label="Toggle admin theme"
          className={`flex h-10 w-10 items-center justify-center border ${pal.border}`}
        >
          {darkMode ? <Sun className="h-4 w-4 text-[#F4DDA8]" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={logoutAdmin}
          aria-label="Sign out"
          className={`flex h-10 items-center gap-1.5 border px-3 text-xs ${pal.border}`}
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Exit</span>
        </button>
      </div>
    </header>
  );
}
