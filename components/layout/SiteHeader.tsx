"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Heart, ShoppingBag, User, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store/StoreProvider";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { AnnouncementBar } from "./AnnouncementBar";
import { MegaMenu } from "./MegaMenu";
import { LiveSearchBox } from "./LiveSearchBox";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function SiteHeader() {
  const { cartCount, wishlist, setCartDrawerOpen, settings, user, cartPulseKey } = useStore();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#E6D8C5] bg-[#FBF5EC]">
      <AnnouncementBar />
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 items-center justify-center border border-[#E6D8C5] text-[#1B2F6B] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/" className="shrink-0">
            <BrandWordmark name={settings.brandName} />
          </Link>
        </div>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          <Link
            href="/shop"
            className="text-sm font-medium text-[#3A2A22] transition-colors hover:text-[#1B2F6B]"
          >
            Shop All
          </Link>
          <button
            type="button"
            onMouseEnter={() => setMegaOpen(true)}
            onClick={() => setMegaOpen((v) => !v)}
            className="inline-flex items-center gap-1 text-sm font-medium text-[#3A2A22] transition-colors hover:text-[#1B2F6B]"
          >
            Categories <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <Link
            href="/wholesale"
            className="text-sm font-medium text-[#3A2A22] transition-colors hover:text-[#1B2F6B]"
          >
            Bulk / Salons
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-[#3A2A22] transition-colors hover:text-[#1B2F6B]"
          >
            Beauty Tips
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-[#3A2A22] transition-colors hover:text-[#1B2F6B]"
          >
            About
          </Link>
        </nav>

        <div className="hidden w-64 xl:block">
          <LiveSearchBox />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href={user ? "/account" : "/login"}
            aria-label="Account"
            className="flex h-11 w-11 items-center justify-center border border-transparent text-[#1B2F6B] hover:border-[#E6D8C5] hover:bg-[#F3E6D3]"
          >
            <User className="h-4 w-4" />
          </Link>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-11 w-11 items-center justify-center border border-transparent text-[#1B2F6B] hover:border-[#E6D8C5] hover:bg-[#F3E6D3]"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 ? (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center bg-[#E8B4B8] px-1 text-[10px] font-semibold text-[#1B2F6B]">
                {wishlist.length}
              </span>
            ) : null}
          </Link>
          <motion.button
            key={cartPulseKey}
            initial={cartPulseKey > 0 ? { scale: 0.92 } : false}
            animate={{ scale: 1 }}
            transition={{ duration: 0.25 }}
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label="Open shopping bag"
            className="relative flex h-11 items-center gap-2 border border-[#1B2F6B] bg-[#1B2F6B] px-3 text-xs font-medium uppercase tracking-wider text-[#FBF5EC] hover:bg-[#142456]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center bg-[#D9962B] px-1 text-[11px] font-semibold text-[#1B2F6B]">
              {cartCount}
            </span>
          </motion.button>
        </div>

        {megaOpen ? <MegaMenu onClose={() => setMegaOpen(false)} /> : null}
      </div>
      <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
