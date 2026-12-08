import { SEED_CATEGORIES } from "@/lib/data/categories";
import { SEED_PRODUCTS } from "@/lib/data/products";
import { SEED_COUPONS } from "@/lib/data/seedCoupons";
import { SEED_CUSTOMERS } from "@/lib/data/seedCustomers";
import { SEED_ENQUIRIES } from "@/lib/data/seedEnquiries";
import { SEED_ORDERS } from "@/lib/data/seedOrders";
import { SEED_REVIEWS } from "@/lib/data/seedReviews";
import { SEED_CMS } from "@/lib/data/seedCms";
import {
  SEED_ACTIVITY_LOG,
  SEED_INVENTORY_LOG,
  SEED_NOTIFICATIONS,
  SEED_PAYMENT_CONFIG,
  SEED_SETTINGS,
  SEED_SHIPPING_ZONES,
  SEED_STAFF,
} from "@/lib/data/seedAdmin";
import {
  ActivityLogEntry,
  Category,
  CmsContent,
  Coupon,
  Customer,
  InventoryAdjustment,
  NotificationTemplate,
  Order,
  OrderStatus,
  PaymentGatewayConfig,
  Product,
  Review,
  ShippingZone,
  StaffMember,
  StoreSettings,
  WholesaleEnquiry,
} from "@/lib/types";
import { STORAGE_KEYS, readStorage, writeStorage } from "./storage";

function appendActivity(actor: string, module: string, action: string, detail: string) {
  const logs = readStorage<ActivityLogEntry[]>(STORAGE_KEYS.ACTIVITY_LOG, SEED_ACTIVITY_LOG);
  const entry: ActivityLogEntry = {
    id: `act-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actor,
    module,
    action,
    detail,
  };
  writeStorage(STORAGE_KEYS.ACTIVITY_LOG, [entry, ...logs].slice(0, 200));
}

export const adminApi = {
  getProducts: () => readStorage<Product[]>(STORAGE_KEYS.PRODUCTS, SEED_PRODUCTS),
  saveProducts: (items: Product[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.PRODUCTS, items);
    appendActivity(actor, "Products", "Updated Catalog", `${items.length} products saved`);
  },
  getCategories: () => readStorage<Category[]>(STORAGE_KEYS.CATEGORIES, SEED_CATEGORIES),
  saveCategories: (items: Category[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.CATEGORIES, items);
    appendActivity(actor, "Categories", "Updated Categories", `${items.length} categories saved`);
  },
  getOrders: () => readStorage<Order[]>(STORAGE_KEYS.ORDERS, SEED_ORDERS),
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    trackingNumber?: string,
    actor = "Admin"
  ): Order[] => {
    const orders = adminApi.getOrders().map((o) => {
      if (o.id !== orderId) return o;
      const now = new Date().toISOString();
      return {
        ...o,
        status,
        trackingNumber: trackingNumber ?? o.trackingNumber,
        updatedAt: now,
        timeline: [
          ...o.timeline,
          { status, timestamp: now, note: trackingNumber ? `Tracking: ${trackingNumber}` : `Updated to ${status}` },
        ],
      };
    });
    writeStorage(STORAGE_KEYS.ORDERS, orders);
    appendActivity(actor, "Orders", `Order ${status}`, `Order ${orderId} set to ${status}`);
    return orders;
  },
  getCustomers: () => readStorage<Customer[]>(STORAGE_KEYS.CUSTOMERS, SEED_CUSTOMERS),
  saveCustomers: (items: Customer[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.CUSTOMERS, items);
    appendActivity(actor, "Customers", "Updated Customers", `${items.length} profiles`);
  },
  getEnquiries: () => readStorage<WholesaleEnquiry[]>(STORAGE_KEYS.ENQUIRIES, SEED_ENQUIRIES),
  saveEnquiries: (items: WholesaleEnquiry[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.ENQUIRIES, items);
    appendActivity(actor, "Enquiries", "Updated Enquiry", `Wholesale inbox updated`);
  },
  getCoupons: () => readStorage<Coupon[]>(STORAGE_KEYS.COUPONS, SEED_COUPONS),
  saveCoupons: (items: Coupon[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.COUPONS, items);
    appendActivity(actor, "Coupons", "Saved Coupons", `${items.length} offers configured`);
  },
  getReviews: () => readStorage<Review[]>(STORAGE_KEYS.REVIEWS, SEED_REVIEWS),
  saveReviews: (items: Review[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.REVIEWS, items);
    appendActivity(actor, "Reviews", "Moderated Reviews", `${items.length} total reviews`);
  },
  getCms: () => readStorage<CmsContent>(STORAGE_KEYS.CMS, SEED_CMS),
  saveCms: (cms: CmsContent, actor = "Admin") => {
    writeStorage(STORAGE_KEYS.CMS, cms);
    appendActivity(actor, "CMS", "Updated Content", `Saved homepage / blog / FAQ / policies`);
  },
  getInventoryLog: () => readStorage<InventoryAdjustment[]>(STORAGE_KEYS.INVENTORY_LOG, SEED_INVENTORY_LOG),
  adjustInventory: (
    productId: string,
    delta: number,
    type: InventoryAdjustment["type"],
    reason: string,
    actor = "Admin"
  ) => {
    const products = adminApi.getProducts();
    let logEntry: InventoryAdjustment | null = null;
    const updated = products.map((p) => {
      if (p.id !== productId) return p;
      const nextStock = Math.max(0, p.stock + delta);
      logEntry = {
        id: `inv-${Date.now()}`,
        productId: p.id,
        productName: p.name,
        sku: p.sku,
        type,
        delta,
        previousStock: p.stock,
        newStock: nextStock,
        reason,
        actor,
        timestamp: new Date().toISOString(),
      };
      return { ...p, stock: nextStock };
    });
    writeStorage(STORAGE_KEYS.PRODUCTS, updated);
    if (logEntry) {
      const currentLog = adminApi.getInventoryLog();
      writeStorage(STORAGE_KEYS.INVENTORY_LOG, [logEntry, ...currentLog]);
      appendActivity(actor, "Inventory", type, `${(logEntry as InventoryAdjustment).sku} (${delta >= 0 ? "+" : ""}${delta})`);
    }
    return { products: updated, log: adminApi.getInventoryLog() };
  },
  getShippingZones: () => readStorage<ShippingZone[]>(STORAGE_KEYS.SHIPPING_ZONES, SEED_SHIPPING_ZONES),
  saveShippingZones: (items: ShippingZone[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.SHIPPING_ZONES, items);
    appendActivity(actor, "Shipping", "Updated Zones", `${items.length} delivery zones`);
  },
  getPaymentConfig: () => readStorage<PaymentGatewayConfig>(STORAGE_KEYS.PAYMENT_CONFIG, SEED_PAYMENT_CONFIG),
  savePaymentConfig: (cfg: PaymentGatewayConfig, actor = "Admin") => {
    writeStorage(STORAGE_KEYS.PAYMENT_CONFIG, cfg);
    appendActivity(actor, "Payments & Tax", "Updated Config", `GST ${cfg.gstPercent}%, Free ship ₹${cfg.freeShippingThreshold}`);
  },
  getNotifications: () => readStorage<NotificationTemplate[]>(STORAGE_KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS),
  saveNotifications: (items: NotificationTemplate[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.NOTIFICATIONS, items);
    appendActivity(actor, "Notifications", "Updated Templates", `${items.length} templates`);
  },
  getStaff: () => readStorage<StaffMember[]>(STORAGE_KEYS.STAFF, SEED_STAFF),
  saveStaff: (items: StaffMember[], actor = "Admin") => {
    writeStorage(STORAGE_KEYS.STAFF, items);
    appendActivity(actor, "Staff & Roles", "Updated Team", `${items.length} staff members`);
  },
  getSettings: () => readStorage<StoreSettings>(STORAGE_KEYS.SETTINGS, SEED_SETTINGS),
  saveSettings: (settings: StoreSettings, actor = "Admin") => {
    writeStorage(STORAGE_KEYS.SETTINGS, settings);
    appendActivity(actor, "Settings", "Saved Store Settings", settings.brandName);
  },
  getActivityLog: () => readStorage<ActivityLogEntry[]>(STORAGE_KEYS.ACTIVITY_LOG, SEED_ACTIVITY_LOG),
};
