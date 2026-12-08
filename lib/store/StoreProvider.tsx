"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { storeApi } from "@/lib/api/storeApi";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/api/storage";
import { SEED_CATEGORIES } from "@/lib/data/categories";
import { SEED_PRODUCTS } from "@/lib/data/products";
import { SEED_CMS } from "@/lib/data/seedCms";
import { SEED_PAYMENT_CONFIG, SEED_SETTINGS } from "@/lib/data/seedAdmin";
import {
  Address,
  AuthUser,
  CartItem,
  Category,
  CmsContent,
  PaymentGatewayConfig,
  Product,
  StoreSettings,
  ToastMessage,
} from "@/lib/types";

interface StoreContextValue {
  hydrated: boolean;
  products: Product[];
  categories: Category[];
  cms: CmsContent;
  settings: StoreSettings;
  paymentConfig: PaymentGatewayConfig;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  wishlist: string[];
  recentlyViewed: string[];
  user: AuthUser | null;
  addresses: Address[];
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  toasts: ToastMessage[];
  toast: (title: string, description?: string, variant?: ToastMessage["variant"]) => void;
  dismissToast: (id: string) => void;
  addToCart: (product: Product, quantity?: number, variantId?: string, openDrawer?: boolean) => void;
  updateCartQty: (productId: string, variantId: string | undefined, qty: number) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  trackRecentlyViewed: (productId: string) => void;
  loginUser: (user: AuthUser) => void;
  logoutUser: () => void;
  saveAddresses: (next: Address[]) => void;
  refreshCatalog: () => void;
  cartPulseKey: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [cms, setCms] = useState<CmsContent>(SEED_CMS);
  const [settings, setSettings] = useState<StoreSettings>(SEED_SETTINGS);
  const [paymentConfig, setPaymentConfig] = useState<PaymentGatewayConfig>(SEED_PAYMENT_CONFIG);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [cartPulseKey, setCartPulseKey] = useState(0);

  const refreshCatalog = useCallback(() => {
    setProducts(storeApi.getProducts());
    setCategories(storeApi.getCategories());
    setCms(storeApi.getCms());
    setSettings(storeApi.getSettings());
    setPaymentConfig(storeApi.getPaymentConfig());
  }, []);

  useEffect(() => {
    refreshCatalog();
    setCart(readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
    setWishlist(readStorage<string[]>(STORAGE_KEYS.WISHLIST, []));
    setRecentlyViewed(readStorage<string[]>(STORAGE_KEYS.RECENTLY_VIEWED, []));
    setUser(readStorage<AuthUser | null>(STORAGE_KEYS.USER_AUTH, null));
    setAddresses(readStorage<Address[]>(STORAGE_KEYS.USER_ADDRESSES, []));
    setHydrated(true);
  }, [refreshCatalog]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (title: string, description?: string, variant: ToastMessage["variant"] = "default") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      setTimeout(() => dismissToast(id), 3200);
    },
    [dismissToast]
  );

  const addToCart = useCallback(
    (product: Product, quantity = 1, variantId?: string, openDrawer = true) => {
      const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === product.id && i.variantId === variant?.id
        );
        const next = [...prev];
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            quantity: Math.min(product.stock || 99, next[idx].quantity + quantity),
          };
        } else {
          next.push({
            productId: product.id,
            variantId: variant?.id,
            variantLabel: variant?.label,
            quantity: Math.min(product.stock || 99, quantity),
          });
        }
        writeStorage(STORAGE_KEYS.CART, next);
        return next;
      });
      setCartPulseKey((k) => k + 1);
      toast("Added to Bag", `${product.name} × ${quantity}`, "success");
      if (openDrawer) setCartDrawerOpen(true);
    },
    [toast]
  );

  const updateCartQty = useCallback(
    (productId: string, variantId: string | undefined, qty: number) => {
      setCart((prev) => {
        const next =
          qty <= 0
            ? prev.filter((i) => !(i.productId === productId && i.variantId === variantId))
            : prev.map((i) =>
                i.productId === productId && i.variantId === variantId
                  ? { ...i, quantity: qty }
                  : i
              );
        writeStorage(STORAGE_KEYS.CART, next);
        return next;
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string, variantId?: string) => {
    setCart((prev) => {
      const next = prev.filter(
        (i) => !(i.productId === productId && i.variantId === variantId)
      );
      writeStorage(STORAGE_KEYS.CART, next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    writeStorage(STORAGE_KEYS.CART, []);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
        writeStorage(STORAGE_KEYS.WISHLIST, next);
        toast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
        return next;
      });
    },
    [toast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const trackRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, 8);
      writeStorage(STORAGE_KEYS.RECENTLY_VIEWED, next);
      return next;
    });
  }, []);

  const loginUser = useCallback((nextUser: AuthUser) => {
    setUser(nextUser);
    writeStorage(STORAGE_KEYS.USER_AUTH, nextUser);
  }, []);

  const logoutUser = useCallback(() => {
    setUser(null);
    writeStorage(STORAGE_KEYS.USER_AUTH, null);
  }, []);

  const saveAddresses = useCallback((next: Address[]) => {
    setAddresses(next);
    writeStorage(STORAGE_KEYS.USER_ADDRESSES, next);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const prod = products.find((p) => p.id === item.productId);
      if (!prod) return sum;
      const variant = prod.variants.find((v) => v.id === item.variantId);
      const unitPrice = prod.price + (variant?.priceDelta ?? 0);
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [cart, products]);

  const value = useMemo(
    () => ({
      hydrated,
      products,
      categories,
      cms,
      settings,
      paymentConfig,
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      recentlyViewed,
      user,
      addresses,
      cartDrawerOpen,
      setCartDrawerOpen,
      quickViewProduct,
      setQuickViewProduct,
      toasts,
      toast,
      dismissToast,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      trackRecentlyViewed,
      loginUser,
      logoutUser,
      saveAddresses,
      refreshCatalog,
      cartPulseKey,
    }),
    [
      hydrated,
      products,
      categories,
      cms,
      settings,
      paymentConfig,
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      recentlyViewed,
      user,
      addresses,
      cartDrawerOpen,
      quickViewProduct,
      toasts,
      toast,
      dismissToast,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      trackRecentlyViewed,
      loginUser,
      logoutUser,
      saveAddresses,
      refreshCatalog,
      cartPulseKey,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
