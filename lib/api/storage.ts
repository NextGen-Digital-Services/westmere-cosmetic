export const STORAGE_KEYS = {
  PRODUCTS: "salon_atelier_products_v1",
  CATEGORIES: "salon_atelier_categories_v1",
  ORDERS: "salon_atelier_orders_v1",
  CUSTOMERS: "salon_atelier_customers_v1",
  COUPONS: "salon_atelier_coupons_v1",
  ENQUIRIES: "salon_atelier_enquiries_v1",
  REVIEWS: "salon_atelier_reviews_v1",
  CMS: "salon_atelier_cms_v1",
  INVENTORY_LOG: "salon_atelier_inventory_log_v1",
  SHIPPING_ZONES: "salon_atelier_shipping_zones_v1",
  PAYMENT_CONFIG: "salon_atelier_payment_config_v1",
  NOTIFICATIONS: "salon_atelier_notifications_v1",
  STAFF: "salon_atelier_staff_v1",
  SETTINGS: "salon_atelier_settings_v1",
  ACTIVITY_LOG: "salon_atelier_activity_log_v1",
  CART: "salon_atelier_cart_v1",
  WISHLIST: "salon_atelier_wishlist_v1",
  RECENTLY_VIEWED: "salon_atelier_recent_v1",
  USER_AUTH: "salon_atelier_user_auth_v1",
  USER_ADDRESSES: "salon_atelier_user_addresses_v1",
  ADMIN_AUTH: "salon_atelier_admin_auth_v1",
  ADMIN_THEME: "salon_atelier_admin_theme_v1",
  NEWSLETTER: "salon_atelier_newsletter_v1",
  COOKIE_NOTICE: "salon_atelier_cookie_notice_v1",
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in demo mode
  }
}

export function clearAllDemoStorage(): void {
  if (typeof window === "undefined") return;
  Object.values(STORAGE_KEYS).forEach((k) => {
    window.localStorage.removeItem(k);
  });
}
