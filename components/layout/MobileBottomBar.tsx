"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Store, Search, Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";

export function MobileBottomBar() {
  const pathname = usePathname();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();

  const items = [
    { href: "/", label: "Home", icon: Home },
    { href: "/shop", label: "Shop", icon: Store },
    { href: "/search", label: "Search", icon: Search },
    { href: "/wishlist", label: "Wishlist", icon: Heart, badge: wishlist.length },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="no-print fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-[#E6D8C5] bg-[#FBF5EC] md:hidden"
    >
      {items.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
              active ? "bg-[#F3E6D3] text-[#1B2F6B]" : "text-[#7A6A60]"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
            {item.badge ? (
              <span className="absolute right-3 top-1.5 flex h-4 min-w-[16px] items-center justify-center bg-[#E8B4B8] px-1 text-[9px] font-bold text-[#1B2F6B]">
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={() => setCartDrawerOpen(true)}
        className="relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#1B2F6B]"
      >
        <ShoppingBag className="h-4 w-4" />
        <span>Cart</span>
        {cartCount > 0 ? (
          <span className="absolute right-3 top-1.5 flex h-4 min-w-[16px] items-center justify-center bg-[#D9962B] px-1 text-[9px] font-bold text-[#1B2F6B]">
            {cartCount}
          </span>
        ) : null}
      </button>
    </nav>
  );
}
