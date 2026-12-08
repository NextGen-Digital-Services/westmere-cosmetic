"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/api/storage";

export function NewsletterBand() {
  const { toast } = useStore();
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const prev = readStorage<string[]>(STORAGE_KEYS.NEWSLETTER, []);
    writeStorage(STORAGE_KEYS.NEWSLETTER, Array.from(new Set([email.trim(), ...prev])));
    setEmail("");
    toast("Added to Dispatch List", "Restock updates saved locally.", "success");
  };

  return (
    <section className="border-b border-[#E6D8C5] bg-[#F3E6D3] py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <p className="micro-label text-[#C9707F]">Restock Alerts & Parlour Pricing</p>
          <h2 className="mt-2 font-display text-3xl font-medium text-[#1B2F6B]">
            Opening a New Cabin or Restocking Monthly?
          </h2>
          <p className="mt-2 text-sm text-[#7A6A60]">
            Subscribe for restock alerts or request a custom wholesale sheet directly.
          </p>
        </div>

        <div className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
          <form onSubmit={submit} className="flex flex-1">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter salon email"
              aria-label="Email for restock updates"
              className="h-12 min-w-0 flex-1 border border-[#E6D8C5] bg-[#FBF5EC] px-4 text-sm text-[#3A2A22] focus:border-[#1B2F6B] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center gap-2 bg-[#1B2F6B] px-5 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC] hover:bg-[#142456]"
            >
              Join <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          <Link
            href="/wholesale"
            className="inline-flex h-12 items-center justify-center border border-[#1B2F6B] bg-[#D9962B] px-5 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B] hover:bg-[#F4DDA8]"
          >
            Bulk Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
