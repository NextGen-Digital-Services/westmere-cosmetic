import { SEED_CATEGORIES } from "@/lib/data/categories";
import { SEED_PRODUCTS } from "@/lib/data/products";
import { SEED_COUPONS } from "@/lib/data/seedCoupons";
import { SEED_ORDERS } from "@/lib/data/seedOrders";
import { SEED_REVIEWS } from "@/lib/data/seedReviews";
import { SEED_CMS } from "@/lib/data/seedCms";
import { SEED_ENQUIRIES } from "@/lib/data/seedEnquiries";
import { SEED_PAYMENT_CONFIG, SEED_SETTINGS, SEED_SHIPPING_ZONES } from "@/lib/data/seedAdmin";
import {
  Category,
  CmsContent,
  Coupon,
  Order,
  PaymentGatewayConfig,
  Product,
  Review,
  ShippingZone,
  StoreSettings,
  WholesaleEnquiry,
} from "@/lib/types";
import { STORAGE_KEYS, readStorage, writeStorage } from "./storage";

/**
 * Storefront Data Service Layer
 * Swap these functions for Shopify / Supabase / Node API calls without touching UI components.
 */
export const storeApi = {
  getProducts(): Product[] {
    return readStorage<Product[]>(STORAGE_KEYS.PRODUCTS, SEED_PRODUCTS);
  },

  getActiveProducts(): Product[] {
    return this.getProducts().filter((p) => p.status === "Active");
  },

  getProductBySlug(slug: string): Product | undefined {
    return this.getProducts().find((p) => p.slug === slug);
  },

  getCategories(): Category[] {
    const cats = readStorage<Category[]>(STORAGE_KEYS.CATEGORIES, SEED_CATEGORIES);
    return [...cats].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  getCms(): CmsContent {
    return readStorage<CmsContent>(STORAGE_KEYS.CMS, SEED_CMS);
  },

  getSettings(): StoreSettings {
    return readStorage<StoreSettings>(STORAGE_KEYS.SETTINGS, SEED_SETTINGS);
  },

  getPaymentConfig(): PaymentGatewayConfig {
    return readStorage<PaymentGatewayConfig>(STORAGE_KEYS.PAYMENT_CONFIG, SEED_PAYMENT_CONFIG);
  },

  getShippingZones(): ShippingZone[] {
    return readStorage<ShippingZone[]>(STORAGE_KEYS.SHIPPING_ZONES, SEED_SHIPPING_ZONES);
  },

  getOrders(): Order[] {
    return readStorage<Order[]>(STORAGE_KEYS.ORDERS, SEED_ORDERS);
  },

  findOrderByNumber(orderNumber: string): Order | undefined {
    const normalized = orderNumber.trim().toLowerCase();
    return this.getOrders().find((o) => o.orderNumber.toLowerCase() === normalized);
  },

  createOrder(order: Order): Order {
    const orders = this.getOrders();
    writeStorage(STORAGE_KEYS.ORDERS, [order, ...orders]);

    // Decrement product stock cleanly
    const products = this.getProducts().map((prod) => {
      const bought = order.items
        .filter((i) => i.productId === prod.id)
        .reduce((sum, i) => sum + i.quantity, 0);
      if (!bought) return prod;
      return { ...prod, stock: Math.max(0, prod.stock - bought) };
    });
    writeStorage(STORAGE_KEYS.PRODUCTS, products);
    return order;
  },

  validateCoupon(code: string, subtotal: number): { valid: boolean; coupon?: Coupon; message: string } {
    const coupons = readStorage<Coupon[]>(STORAGE_KEYS.COUPONS, SEED_COUPONS);
    const match = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!match) return { valid: false, message: "Coupon code not found." };
    if (!match.active) return { valid: false, message: "This coupon is currently inactive." };
    if (match.usedCount >= match.usageLimit) return { valid: false, message: "Coupon usage limit reached." };
    if (new Date(match.expiryDate) < new Date()) return { valid: false, message: "Coupon has expired." };
    if (subtotal < match.minOrder) {
      return { valid: false, message: `Minimum order of ₹${match.minOrder} required.` };
    }
    return { valid: true, coupon: match, message: `Applied ${match.code}` };
  },

  getReviewsForProduct(productId: string): Review[] {
    const all = readStorage<Review[]>(STORAGE_KEYS.REVIEWS, SEED_REVIEWS);
    return all.filter((r) => r.productId === productId && r.status === "Approved");
  },

  submitReview(review: Review): void {
    const all = readStorage<Review[]>(STORAGE_KEYS.REVIEWS, SEED_REVIEWS);
    writeStorage(STORAGE_KEYS.REVIEWS, [review, ...all]);
  },

  submitWholesaleEnquiry(enquiry: WholesaleEnquiry): void {
    const all = readStorage<WholesaleEnquiry[]>(STORAGE_KEYS.ENQUIRIES, SEED_ENQUIRIES);
    writeStorage(STORAGE_KEYS.ENQUIRIES, [enquiry, ...all]);
  },
};
