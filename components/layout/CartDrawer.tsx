"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Truck, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { formatINR } from "@/lib/utils/format";
import { CartDrawerItem } from "./CartDrawerItem";

export function CartDrawer() {
  const {
    cart,
    products,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeFromCart,
    paymentConfig,
  } = useStore();

  const threshold = paymentConfig.freeShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, Math.round((cartSubtotal / threshold) * 100));

  return (
    <AnimatePresence>
      {cartDrawerOpen ? (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 bg-[#1B2F6B]/55"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E6D8C5] bg-[#FBF5EC]"
          >
            <div className="flex items-center justify-between border-b border-[#E6D8C5] px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-[#1B2F6B]" />
                <h2 className="font-display text-xl font-medium text-[#1B2F6B]">Your Salon Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Close bag"
                className="flex h-10 w-10 items-center justify-center border border-[#E6D8C5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-[#E6D8C5] bg-[#F3E6D3] px-5 py-3">
              <div className="flex items-center gap-2 text-xs text-[#3A2A22]">
                <Truck className="h-4 w-4 text-[#1B2F6B]" />
                {remaining === 0 ? (
                  <span className="font-medium text-[#1B2F6B]">Unlocked complimentary standard shipping!</span>
                ) : (
                  <span>Add <strong>{formatINR(remaining)}</strong> more for free standard shipping</span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full bg-[#E6D8C5]">
                <div className="h-full bg-[#D9962B] transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <p className="font-display text-xl text-[#1B2F6B]">Your bag is empty</p>
                  <p className="text-sm text-[#7A6A60]">Explore waxing kits, bridal facials, and salon tools.</p>
                  <Link
                    href="/shop"
                    onClick={() => setCartDrawerOpen(false)}
                    className="bg-[#1B2F6B] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FBF5EC]"
                  >
                    Browse Supplies
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E6D8C5]">
                  {cart.map((item) => {
                    const p = products.find((prod) => prod.id === item.productId);
                    if (!p) return null;
                    return (
                      <CartDrawerItem
                        key={`${item.productId}-${item.variantId}`}
                        product={p}
                        variantId={item.variantId}
                        quantity={item.quantity}
                        onCloseDrawer={() => setCartDrawerOpen(false)}
                        onUpdateQty={updateCartQty}
                        onRemove={removeFromCart}
                      />
                    );
                  })}
                </ul>
              )}
            </div>

            {cart.length > 0 ? (
              <div className="space-y-3 border-t border-[#E6D8C5] bg-[#F3E6D3] p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#7A6A60]">Subtotal</span>
                  <span className="font-display text-xl font-semibold text-[#1B2F6B]">{formatINR(cartSubtotal)}</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link href="/cart" onClick={() => setCartDrawerOpen(false)} className="flex min-h-[44px] items-center justify-center border border-[#1B2F6B] bg-[#FBF5EC] text-xs font-medium uppercase tracking-wider text-[#1B2F6B]">
                    View Bag
                  </Link>
                  <Link href="/checkout" onClick={() => setCartDrawerOpen(false)} className="flex min-h-[44px] items-center justify-center bg-[#1B2F6B] text-xs font-medium uppercase tracking-wider text-[#FBF5EC] hover:bg-[#142456]">
                    Checkout
                  </Link>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
