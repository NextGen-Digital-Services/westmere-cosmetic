"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ShieldAlert, CreditCard, Smartphone, Banknote, CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { storeApi } from "@/lib/api/storeApi";
import { formatINR } from "@/lib/utils/format";
import { PaymentMethod } from "@/lib/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

function CheckoutInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const couponParam = searchParams.get("coupon") ?? "";
  const { cart, products, cartSubtotal, clearCart, user, paymentConfig, toast, refreshCatalog } =
    useStore();

  const [fullName, setFullName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [salonName, setSalonName] = useState(user?.salonName ?? "");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"Standard" | "Express">("Standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");

  const couponCheck = couponParam
    ? storeApi.validateCoupon(couponParam, cartSubtotal)
    : { valid: false, coupon: undefined };
  const discount = couponCheck.coupon
    ? couponCheck.coupon.type === "percentage"
      ? Math.round((cartSubtotal * couponCheck.coupon.value) / 100)
      : couponCheck.coupon.value
    : 0;
  const shippingFee =
    deliveryMethod === "Express"
      ? 299
      : cartSubtotal >= paymentConfig.freeShippingThreshold
        ? 0
        : 149;
  const taxable = Math.max(0, cartSubtotal - discount);
  const taxAmount = paymentConfig.gstEnabled
    ? Math.round((taxable * paymentConfig.gstPercent) / 100)
    : 0;
  const total = taxable + shippingFee + taxAmount;

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const orderItems = cart
      .map((item) => {
        const p = products.find((prod) => prod.id === item.productId);
        if (!p) return null;
        return {
          productId: p.id,
          sku: p.sku,
          name: p.name,
          variantLabel: item.variantLabel,
          image: p.image,
          price: p.price,
          quantity: item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const now = new Date().toISOString();
    const orderNum = `SLN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    storeApi.createOrder({
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: now,
      updatedAt: now,
      customerId: user?.id ?? "guest",
      customerName: fullName,
      customerEmail: email,
      customerPhone: phone,
      shippingAddress: {
        id: `addr-${Date.now()}`,
        fullName,
        phone,
        salonName,
        line1,
        city,
        state: stateName,
        pincode,
      },
      deliveryMethod,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "Pending COD" : "Simulated Paid",
      status: "Pending",
      items: orderItems,
      subtotal: cartSubtotal,
      discount,
      couponCode: couponCheck.coupon?.code,
      shippingFee,
      taxAmount,
      total,
      timeline: [{ status: "Pending", timestamp: now, note: "Simulated order created." }],
    });
    clearCart();
    refreshCatalog();
    toast("Simulated Order Placed", `Reference ${orderNum}`, "success");
    router.push(`/order-success?order=${orderNum}`);
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl border border-[#E6D8C5] bg-[#F3E6D3] p-10 text-center">
        <h2 className="font-display text-2xl text-[#1B2F6B]">Your bag is empty</h2>
        <Link href="/shop" className="mt-4 inline-block bg-[#1B2F6B] px-6 py-3 text-xs uppercase tracking-widest text-[#FBF5EC]">
          Shop Supplies
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={placeOrder} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div className="flex items-start gap-3 border border-[#D9962B] bg-[#F4DDA8] p-4 text-xs text-[#3A2A22]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2F6B]" />
          <p>
            <strong>Simulated Checkout:</strong> No real payment gateway or bank charge occurs.
            Orders are stored locally in your browser and appear immediately in Admin Orders.
          </p>
        </div>

        <div className="space-y-4 border border-[#E6D8C5] bg-[#FBF5EC] p-6">
          <h2 className="font-display text-xl font-medium text-[#1B2F6B]">Salon & Delivery Address</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" className="h-11 border border-[#E6D8C5] bg-[#F3E6D3] px-3 text-sm" />
            <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile / WhatsApp" className="h-11 border border-[#E6D8C5] bg-[#F3E6D3] px-3 text-sm" />
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="h-11 border border-[#E6D8C5] bg-[#F3E6D3] px-3 text-sm" />
            <input value={salonName} onChange={(e) => setSalonName(e.target.value)} placeholder="Salon / Parlour Name (Optional)" className="h-11 border border-[#E6D8C5] bg-[#F3E6D3] px-3 text-sm" />
          </div>
          <input required value={line1} onChange={(e) => setLine1(e.target.value)} placeholder="Street Address / Floor / Shop No." className="h-11 w-full border border-[#E6D8C5] bg-[#F3E6D3] px-3 text-sm" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="h-11 border border-[#E6D8C5] bg-[#F3E6D3] px-3 text-sm" />
            <input required value={stateName} onChange={(e) => setStateName(e.target.value)} placeholder="State" className="h-11 border border-[#E6D8C5] bg-[#F3E6D3] px-3 text-sm" />
            <input required value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="PIN Code" className="h-11 border border-[#E6D8C5] bg-[#F3E6D3] px-3 text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border border-[#E6D8C5] bg-[#FBF5EC] p-6 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-lg text-[#1B2F6B]">Delivery Speed</h3>
            <div className="mt-3 space-y-2 text-sm">
              {(["Standard", "Express"] as const).map((m) => (
                <label key={m} className="flex min-h-[44px] cursor-pointer items-center justify-between border border-[#E6D8C5] bg-[#F3E6D3] px-3">
                  <span className="flex items-center gap-2">
                    <input type="radio" checked={deliveryMethod === m} onChange={() => setDeliveryMethod(m)} />
                    {m} Delivery
                  </span>
                  <span className="text-xs font-medium">
                    {m === "Express" ? formatINR(299) : cartSubtotal >= paymentConfig.freeShippingThreshold ? "Free" : formatINR(149)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg text-[#1B2F6B]">Simulated Payment</h3>
            <div className="mt-3 space-y-2 text-sm">
              {[
                { id: "UPI" as const, label: "UPI (Simulated)", icon: Smartphone },
                { id: "Card" as const, label: "Card (Simulated)", icon: CreditCard },
                { id: "COD" as const, label: "Cash on Delivery (Simulated)", icon: Banknote },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <label key={opt.id} className="flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#E6D8C5] bg-[#F3E6D3] px-3">
                    <input type="radio" checked={paymentMethod === opt.id} onChange={() => setPaymentMethod(opt.id)} />
                    <Icon className="h-4 w-4 text-[#1B2F6B]" />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <aside className="h-fit space-y-4 border border-[#E6D8C5] bg-[#F3E6D3] p-6 lg:col-span-5">
        <h2 className="font-display text-2xl font-medium text-[#1B2F6B]">Order Totals</h2>
        <dl className="space-y-2 border-y border-[#E6D8C5] py-4 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(cartSubtotal)}</dd></div>
          {discount > 0 ? <div className="flex justify-between text-[#1B2F6B]"><dt>Coupon</dt><dd>-{formatINR(discount)}</dd></div> : null}
          <div className="flex justify-between"><dt>Delivery</dt><dd>{shippingFee === 0 ? "Free" : formatINR(shippingFee)}</dd></div>
          {paymentConfig.gstEnabled ? <div className="flex justify-between"><dt>Estimated GST ({paymentConfig.gstPercent}%)</dt><dd>{formatINR(taxAmount)}</dd></div> : null}
        </dl>
        <div className="flex items-center justify-between">
          <span className="font-medium">Total Payable (Simulated)</span>
          <span className="font-display text-2xl font-semibold text-[#1B2F6B]">{formatINR(total)}</span>
        </div>
        <button type="submit" className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#1B2F6B] text-xs font-semibold uppercase tracking-widest text-[#FBF5EC] hover:bg-[#142456]">
          <CheckCircle2 className="h-4 w-4 text-[#F4DDA8]" /> Place Simulated Order
        </button>
      </aside>
    </form>
  );
}

export default function CheckoutPage() {
  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
        <SectionHeading eyebrow="Simulated Checkout" title="Complete Your Order" />
        <Suspense fallback={<p className="text-sm">Loading checkout...</p>}>
          <CheckoutInner />
        </Suspense>
      </div>
    </section>
  );
}
