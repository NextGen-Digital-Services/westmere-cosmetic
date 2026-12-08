"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CartDrawer } from "./CartDrawer";
import { MobileBottomBar } from "./MobileBottomBar";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { ToastViewport } from "@/components/ui/ToastViewport";
import { CookieNotice } from "@/components/ui/CookieNotice";
import { FloatingActions } from "@/components/ui/FloatingActions";

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return (
      <>
        {children}
        <ToastViewport />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF5EC] text-[#3A2A22]">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CartDrawer />
      <QuickViewModal />
      <MobileBottomBar />
      <FloatingActions />
      <CookieNotice />
      <ToastViewport />
    </div>
  );
}
