"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, Tag, ArrowRight, Truck } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { storeApi } from "@/lib/api/storeApi";
import { formatINR } from "@/lib/utils/format";
import { ProductImageTile } from "@/components/ui/ProductImageTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Coupon } from "@/lib/types";

export default function CartPage() {
  const { cart, products, cartSubtotal, updateCartQty, removeFromCart, paymentConfig, toast } =
    useStore();
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const discount = appliedCoupon
    ? appliedCoupon.type === "percentage"
      ? Math.round((cartSubtotal * appliedCoupon.value) / 100)
      : appliedCoupon.value
    : 0;
  const threshold = paymentConfig.freeShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, Math.round((cartSubtotal / threshold) * 100));

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = storeApi.validateCoupon(couponInput, cartSubtotal);
    if (!res.valid || !res.coupon) {
      toast("Invalid Coupon", res.message, "error");
      return;
    }
    setAppliedCoupon(res.coupon);
    toast("Coupon Applied", res.message, "success");
  };

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Shopping Bag"
          title="Your Salon Supply Order"
          subtitle="Try demo code SALON10 (10% off ₹1,500+) or BRIDAL300 (₹300 off ₹2,500+)."
        />

        {cart.length === 0 ? (
          <div className="border border-[#E6D8C5] bg-[#F3E6D3] p-12 text-center">
            <p className="font-display text-2xl text-[#1B2F6B]">Your bag is currently empty</p>
            <Link
              href="/shop"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 bg-[#1B2F6B] px-7 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]"
            >
              Browse Supplies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="border border-[#E6D8C5] bg-[#F3E6D3] p-4">
                <div className="flex items-center gap-2 text-xs text-[#3A2A22]">
                  <Truck className="h-4 w-4 text-[#1B2F6B]" />
                  {remaining === 0
                    ? "Your order qualifies for complimentary standard shipping!"
                    : `Add ${formatINR(remaining)} more for free standard shipping.`}
                </div>
                <div className="mt-2 h-1.5 w-full bg-[#E6D8C5]">
                  <div className="h-full bg-[#D9962B]" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="divide-y divide-[#E6D8C5] border border-[#E6D8C5] bg-[#FBF5EC]">
                {cart.map((item) => {
                  const p = products.find((prod) => prod.id === item.productId);
                  if (!p) return null;
                  return (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="relative h-24 w-24 shrink-0 border border-[#E6D8C5] bg-[#F3E6D3]">
                        <ProductImageTile src={p.image} alt={p.name} sizes="96px" imageClassName="object-contain p-2" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="micro-label text-[#C9707F]">{p.sku}</p>
                        <Link href={`/product/${p.slug}`} className="font-display text-lg font-medium text-[#1B2F6B]">
                          {p.name}
                        </Link>
                        <p className="text-xs text-[#7A6A60]">{formatINR(p.price)} · {p.unitLabel}</p>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center border border-[#E6D8C5] bg-[#F3E6D3]">
                          <button
                            type="button"
                            onClick={() => updateCartQty(p.id, item.variantId, item.quantity - 1)}
                            aria-label="Decrease"
                            className="flex h-10 w-10 items-center justify-center"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(p.id, item.variantId, item.quantity + 1)}
                            aria-label="Increase"
                            className="flex h-10 w-10 items-center justify-center"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="w-24 text-right font-semibold text-[#3A2A22]">
                          {formatINR(p.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(p.id, item.variantId)}
                          aria-label="Remove item"
                          className="p-2 text-[#7A6A60] hover:text-[#C9707F]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="space-y-4 border border-[#E6D8C5] bg-[#F3E6D3] p-6 lg:col-span-4">
              <h2 className="font-display text-2xl font-medium text-[#1B2F6B]">Order Summary</h2>
              <form onSubmit={applyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-3.5 h-3.5 w-3.5 text-[#7A6A60]" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code"
                    className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] pl-8 pr-3 text-xs uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 bg-[#1B2F6B] px-4 text-xs font-semibold uppercase tracking-wider text-[#FBF5EC]"
                >
                  Apply
                </button>
              </form>

              <dl className="space-y-2 border-y border-[#E6D8C5] py-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#7A6A60]">Subtotal</dt>
                  <dd className="font-medium">{formatINR(cartSubtotal)}</dd>
                </div>
                {discount > 0 ? (
                  <div className="flex justify-between text-[#1B2F6B]">
                    <dt>Discount ({appliedCoupon?.code})</dt>
                    <dd>-{formatINR(discount)}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between">
                  <dt className="text-[#7A6A60]">Standard Shipping</dt>
                  <dd>{remaining === 0 ? "Free" : formatINR(149)}</dd>
                </div>
              </dl>

              <div className="flex items-center justify-between">
                <span className="font-medium text-[#3A2A22]">Estimated Total</span>
                <span className="font-display text-2xl font-semibold text-[#1B2F6B]">
                  {formatINR(Math.max(0, cartSubtotal - discount + (remaining === 0 ? 0 : 149)))}
                </span>
              </div>

              <Link
                href={`/checkout${appliedCoupon ? `?coupon=${appliedCoupon.code}` : ""}`}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D9962B] text-xs font-semibold uppercase tracking-widest text-[#1B2F6B] hover:bg-[#F4DDA8]"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
