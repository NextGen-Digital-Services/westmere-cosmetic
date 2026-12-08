"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/api/storage";
import { BrandWordmark } from "@/components/ui/BrandWordmark";

export function SiteFooter() {
  const { settings, categories, toast } = useStore();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const list = readStorage<string[]>(STORAGE_KEYS.NEWSLETTER, []);
    writeStorage(STORAGE_KEYS.NEWSLETTER, Array.from(new Set([email.trim(), ...list])));
    setEmail("");
    toast("Subscribed", "Demo newsletter list updated locally.", "success");
  };

  return (
    <footer className="no-print bg-[#1B2F6B] pb-20 text-[#FBF5EC] md:pb-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <BrandWordmark name={settings.brandName} tone="light" />
          <p className="text-sm leading-relaxed text-[#F3E6D3]">{settings.tagline}</p>
          <div className="space-y-2 text-xs text-[#F3E6D3]">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F4DDA8]" />
              <span>{settings.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#F4DDA8]" />
              <span>{settings.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#F4DDA8]" />
              <span>{settings.email}</span>
            </p>
          </div>
        </div>

        <div>
          <p className="micro-label text-[#F4DDA8]">Shop Categories</p>
          <ul className="mt-4 space-y-2 text-sm text-[#F3E6D3]">
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link href={`/categories/${c.slug}`} className="hover:text-[#F4DDA8]">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="micro-label text-[#F4DDA8]">Support & Policies</p>
          <ul className="mt-4 space-y-2 text-sm text-[#F3E6D3]">
            <li><Link href="/wholesale" className="hover:text-[#F4DDA8]">Bulk / Salon Enquiry</Link></li>
            <li><Link href="/track-order" className="hover:text-[#F4DDA8]">Track Order</Link></li>
            <li><Link href="/faq" className="hover:text-[#F4DDA8]">FAQ</Link></li>
            <li><Link href="/shipping-returns" className="hover:text-[#F4DDA8]">Shipping & Returns</Link></li>
            <li><Link href="/privacy" className="hover:text-[#F4DDA8]">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[#F4DDA8]">Terms & Conditions</Link></li>
            <li><Link href="/admin" className="text-[#F4DDA8] underline">Admin Panel</Link></li>
          </ul>
        </div>

        <div>
          <p className="micro-label text-[#F4DDA8]">Salon Dispatch Updates</p>
          <p className="mt-3 text-xs leading-relaxed text-[#F3E6D3]">
            Receive restock alerts on bridal kits, wax tins, and parlour bundles.
          </p>
          <form onSubmit={handleSubscribe} className="mt-4 flex">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="salon@domain.in"
              aria-label="Newsletter email"
              className="h-11 min-w-0 flex-1 border border-[#F4DDA8]/40 bg-[#142456] px-3 text-sm text-[#FBF5EC] placeholder:text-[#F3E6D3]/60 focus:border-[#D9962B] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#D9962B] text-[#1B2F6B] hover:bg-[#F4DDA8]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-[#FBF5EC]/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#F3E6D3]/80 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {settings.brandName}. Frontend Demo Storefront.</p>
          <p>Solid Flat Craft · INR Demo Catalogue</p>
        </div>
      </div>
    </footer>
  );
}
