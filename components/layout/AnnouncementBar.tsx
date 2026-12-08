"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/lib/store/StoreProvider";

export function AnnouncementBar() {
  const { cms } = useStore();
  return (
    <div className="bg-[#1B2F6B] px-4 py-2 text-center text-xs text-[#FBF5EC]">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3">
        <span className="tracking-wide">{cms.hero.announcementText}</span>
        <Link
          href="/wholesale"
          className="hidden border-b border-[#F4DDA8] font-medium text-[#F4DDA8] hover:text-[#FBF5EC] sm:inline"
        >
          Salon Bulk Quote
        </Link>
      </div>
    </div>
  );
}
