"use client";

import React from "react";
import Link from "next/link";
import { X, ChevronRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { LiveSearchBox } from "./LiveSearchBox";

export function MobileNavDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { categories, settings } = useStore();
  if (!open) return null;

  const links = [
    { href: "/shop", label: "Shop All Supplies" },
    { href: "/wholesale", label: "Bulk / Salon Enquiry" },
    { href: "/track-order", label: "Track Order" },
    { href: "/blog", label: "Beauty Tips & Guides" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/admin", label: "Admin Panel" },
  ];

  return (
    <div className="fixed inset-0 z-[75] flex lg:hidden">
      <div className="fixed inset-0 bg-[#1B2F6B]/60" onClick={onClose} />
      <nav
        aria-label="Mobile menu"
        className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto border-r border-[#E6D8C5] bg-[#FBF5EC] p-5"
      >
        <div className="flex items-center justify-between border-b border-[#E6D8C5] pb-4">
          <span className="font-display text-lg font-semibold text-[#1B2F6B]">
            {settings.brandName}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center border border-[#E6D8C5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="py-4">
          <LiveSearchBox onNavigate={onClose} />
        </div>

        <p className="micro-label mt-2 text-[#C9707F]">Categories</p>
        <ul className="mt-2 divide-y divide-[#E6D8C5] border-y border-[#E6D8C5]">
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                href={`/categories/${cat.slug}`}
                onClick={onClose}
                className="flex min-h-[44px] items-center justify-between py-2 text-sm text-[#3A2A22]"
              >
                <span>{cat.name}</span>
                <ChevronRight className="h-4 w-4 text-[#7A6A60]" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="micro-label mt-5 text-[#C9707F]">Navigation</p>
        <ul className="mt-2 space-y-1">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#1B2F6B]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
