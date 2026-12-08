"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingCart, Boxes } from "lucide-react";
import { useAdmin } from "@/lib/store/AdminProvider";
import { AdminLoginView } from "./AdminLoginView";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopBar } from "./AdminTopBar";
import { getAdminPalette } from "./AdminThemeTokens";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { hydrated, session, darkMode } = useAdmin();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pal = getAdminPalette(darkMode);

  if (!hydrated) {
    return <div className="min-h-screen bg-[#0F1A3D] p-8 text-sm text-[#FBF5EC]">Loading admin...</div>;
  }

  if (!session) {
    return <AdminLoginView />;
  }

  return (
    <div className={`flex min-h-screen ${pal.pageBg}`}>
      <AdminSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopBar onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 pb-20 sm:p-6 lg:pb-8">{children}</main>
      </div>

      <div className={`no-print fixed bottom-0 left-0 right-0 z-30 grid grid-cols-4 border-t lg:hidden ${pal.surface}`}>
        <Link href="/admin" className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[10px]">
          <LayoutDashboard className="h-4 w-4" /> Dashboard
        </Link>
        <Link href="/admin/products" className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[10px]">
          <Package className="h-4 w-4" /> Products
        </Link>
        <Link href="/admin/orders" className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[10px]">
          <ShoppingCart className="h-4 w-4" /> Orders
        </Link>
        <Link href="/admin/inventory" className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[10px]">
          <Boxes className="h-4 w-4" /> Stock
        </Link>
      </div>
    </div>
  );
}
