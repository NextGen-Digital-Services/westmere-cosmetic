"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";

export function FloatingActions() {
  const { settings } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hello ${settings.brandName}, I would like to enquire about salon supplies.`
  )}`;

  return (
    <div className="no-print fixed bottom-20 right-4 z-40 flex flex-col gap-2.5 md:bottom-6 md:right-6">
      {showTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center border border-[#E6D8C5] bg-[#FBF5EC] text-[#1B2F6B] transition-colors hover:bg-[#F3E6D3]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      ) : null}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center border border-[#142456] bg-[#1B2F6B] text-[#FBF5EC] transition-colors hover:bg-[#D9962B] hover:text-[#1B2F6B]"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
