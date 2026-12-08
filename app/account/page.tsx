"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LogOut, MapPin, Package, Heart } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { storeApi } from "@/lib/api/storeApi";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDateShort, formatINR } from "@/lib/utils/format";

export default function AccountPage() {
  const { user, logoutUser, addresses, saveAddresses, wishlist, products, toast } = useStore();
  const [tab, setTab] = useState<"orders" | "addresses" | "wishlist">("orders");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  if (!user) {
    return (
      <section className="bg-[#FBF5EC] px-4 py-16 text-center">
        <h1 className="font-display text-3xl text-[#1B2F6B]">Sign in to view your Salon Account</h1>
        <Link href="/login" className="mt-5 inline-flex min-h-[44px] items-center bg-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]">
          Go to Sign In
        </Link>
      </section>
    );
  }

  const orders = storeApi.getOrders();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const addAddress = (e: React.FormEvent) => {
    e.preventDefault();
    saveAddresses([
      ...addresses,
      {
        id: `addr-${Date.now()}`,
        fullName: user.name,
        phone: user.phone,
        salonName: user.salonName,
        line1,
        city,
        state: "India",
        pincode,
      },
    ]);
    setLine1("");
    setCity("");
    setPincode("");
    toast("Address Saved", "Stored locally for future checkouts.", "success");
  };

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6D8C5] pb-6">
          <SectionHeading
            eyebrow="Salon Account"
            title={user.name}
            subtitle={`${user.email} · ${user.salonName ?? "Demo Partner"}`}
          />
          <button
            type="button"
            onClick={logoutUser}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#1B2F6B] px-4 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "orders" as const, label: "Orders", icon: Package },
            { id: "addresses" as const, label: "Addresses", icon: MapPin },
            { id: "wishlist" as const, label: `Wishlist (${savedProducts.length})`, icon: Heart },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 border px-5 text-xs font-semibold uppercase tracking-wider ${
                  tab === t.id ? "border-[#1B2F6B] bg-[#1B2F6B] text-[#FBF5EC]" : "border-[#E6D8C5] bg-[#F3E6D3]"
                }`}
              >
                <Icon className="h-4 w-4" /> {t.label}
              </button>
            );
          })}
        </div>

        {tab === "orders" ? (
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="flex flex-wrap items-center justify-between gap-4 border border-[#E6D8C5] bg-[#F3E6D3] p-4 text-sm">
                <div>
                  <p className="font-semibold text-[#1B2F6B]">{o.orderNumber}</p>
                  <p className="text-xs text-[#7A6A60]">{formatDateShort(o.createdAt)} · {o.items.length} items</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="bg-[#F4DDA8] px-2.5 py-1 text-xs font-medium">{o.status}</span>
                  <span className="font-semibold">{formatINR(o.total)}</span>
                  <Link href={`/track-order?order=${o.orderNumber}`} className="text-xs font-semibold text-[#1B2F6B] underline">Track</Link>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {tab === "addresses" ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-3">
              {addresses.length === 0 ? (
                <p className="border border-[#E6D8C5] bg-[#F3E6D3] p-5 text-sm text-[#7A6A60]">No saved addresses yet.</p>
              ) : (
                addresses.map((a) => (
                  <div key={a.id} className="border border-[#E6D8C5] bg-[#F3E6D3] p-4 text-sm">
                    <p className="font-semibold text-[#1B2F6B]">{a.salonName ?? a.fullName}</p>
                    <p className="text-xs text-[#3A2A22]">{a.line1}, {a.city} - {a.pincode}</p>
                  </div>
                ))
              )}
            </div>
            <form onSubmit={addAddress} className="space-y-3 border border-[#E6D8C5] bg-[#F3E6D3] p-5">
              <h3 className="font-display text-lg text-[#1B2F6B]">Add Delivery Address</h3>
              <input required value={line1} onChange={(e) => setLine1(e.target.value)} placeholder="Street Address" className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
                <input required value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="PIN Code" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
              </div>
              <button type="submit" className="min-h-[44px] w-full bg-[#1B2F6B] text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]">Save Address</button>
            </form>
          </div>
        ) : null}

        {tab === "wishlist" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savedProducts.map((p) => (
              <Link key={p.id} href={`/product/${p.slug}`} className="border border-[#E6D8C5] bg-[#F3E6D3] p-4 text-sm font-medium text-[#1B2F6B]">
                {p.name} · {formatINR(p.price)}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
