"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/api/storage";
import { ShieldCheck, X } from "lucide-react";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = readStorage<boolean>(STORAGE_KEYS.COOKIE_NOTICE, false);
    if (!dismissed) setVisible(true);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    writeStorage(STORAGE_KEYS.COOKIE_NOTICE, true);
    setVisible(false);
  };

  return (
    <div className="no-print fixed bottom-20 left-4 z-50 max-w-sm border border-[#E6D8C5] bg-[#F3E6D3] p-4 text-xs text-[#3A2A22] md:bottom-6">
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2F6B]" />
        <div className="flex-1 space-y-2">
          <p className="leading-relaxed">
            This storefront uses browser local storage to save your bag, wishlist,
            and demo admin updates.{" "}
            <Link href="/privacy" className="underline hover:text-[#1B2F6B]">
              Privacy details
            </Link>
          </p>
          <button
            type="button"
            onClick={dismiss}
            className="min-h-[36px] bg-[#1B2F6B] px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#FBF5EC] hover:bg-[#142456]"
          >
            Acknowledge
          </button>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close storage notice"
          className="p-1 text-[#7A6A60] hover:text-[#3A2A22]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
