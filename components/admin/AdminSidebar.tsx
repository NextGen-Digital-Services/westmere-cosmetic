"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, ExternalLink, X } from "lucide-react";
import { useAdmin } from "@/lib/store/AdminProvider";
import { ADMIN_NAV_ITEMS } from "./AdminNavConfig";
import { getAdminPalette } from "./AdminThemeTokens";

interface AdminSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { session, darkMode } = useAdmin();
  const pal = getAdminPalette(darkMode);
  const role = session?.role ?? "Owner";
  const visibleItems = ADMIN_NAV_ITEMS.filter((item) => item.roles.includes(role));

  const navList = (isMobile: boolean) => (
    <div className="flex h-full flex-col">
      <div className={`flex h-16 items-center justify-between border-b px-4 ${pal.border}`}>
        {!collapsed || isMobile ? (
          <span className={`font-display text-lg font-semibold ${pal.heading}`}>Admin Console</span>
        ) : (
          <span className={`font-display text-lg font-semibold ${pal.heading}`}>A</span>
        )}
        {isMobile ? (
          <button type="button" onClick={onCloseMobile} aria-label="Close sidebar" className="p-2">
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar width"
            className="hidden p-1.5 lg:block"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        )}
      </div>

      <nav aria-label="Admin navigation" className="flex-1 space-y-0.5 overflow-y-auto p-2">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={isMobile ? onCloseMobile : undefined}
              title={item.label}
              className={`flex min-h-[42px] items-center gap-3 px-3 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#D9962B] text-[#1B2F6B]"
                  : `${pal.rowHover}`
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed || isMobile ? <span className="truncate">{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>

      <div className={`border-t p-3 ${pal.border}`}>
        <Link
          href="/"
          className="flex min-h-[40px] items-center justify-center gap-2 border border-[#D9962B] px-3 text-xs font-medium text-[#D9962B]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {!collapsed || isMobile ? <span>Storefront</span> : null}
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden shrink-0 border-r lg:block ${pal.surface} ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        {navList(false)}
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[70] flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={onCloseMobile} />
          <aside className={`relative z-10 h-full w-64 border-r ${pal.surface}`}>
            {navList(true)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
