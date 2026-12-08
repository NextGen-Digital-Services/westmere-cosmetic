import { BRAND_CONFIG } from "@/lib/brand";
import {
  ActivityLogEntry,
  InventoryAdjustment,
  NotificationTemplate,
  PaymentGatewayConfig,
  ShippingZone,
  StaffMember,
  StoreSettings,
} from "@/lib/types";

export const SEED_SHIPPING_ZONES: ShippingZone[] = [
  {
    id: "zone-1",
    name: "Metro & Tier-1 Cities",
    regions: "Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad",
    standardRate: 149,
    expressRate: 299,
    estimatedDays: "2–4 Business Days",
    active: true,
  },
  {
    id: "zone-2",
    name: "Rest of India",
    regions: "All other serviceable Indian PIN codes",
    standardRate: 199,
    expressRate: 349,
    estimatedDays: "4–7 Business Days",
    active: true,
  },
];

export const SEED_PAYMENT_CONFIG: PaymentGatewayConfig = {
  upiEnabled: true,
  cardEnabled: true,
  codEnabled: true,
  codFee: 0,
  codMaxOrder: 15000,
  gstEnabled: true,
  gstPercent: 18,
  freeShippingThreshold: BRAND_CONFIG.FREE_SHIPPING_THRESHOLD,
};

export const SEED_NOTIFICATIONS: NotificationTemplate[] = [
  {
    id: "notif-1",
    name: "Order Confirmation",
    channel: "Email",
    trigger: "When customer places an order",
    subject: "Order {{orderNumber}} Confirmed — Thank you",
    body: "Hi {{customerName}}, your simulated order {{orderNumber}} totaling {{total}} has been received.",
    enabled: true,
  },
  {
    id: "notif-2",
    name: "Dispatch & Tracking Alert",
    channel: "WhatsApp",
    trigger: "When order status moves to Shipped",
    subject: "Dispatched: {{orderNumber}}",
    body: "Your salon supply parcel {{orderNumber}} is on the way. Tracking ID: {{trackingNumber}}.",
    enabled: true,
  },
  {
    id: "notif-3",
    name: "Low Stock Admin Alert",
    channel: "Email",
    trigger: "When SKU stock reaches threshold",
    subject: "Low Stock Notice: {{sku}}",
    body: "{{productName}} ({{sku}}) is down to {{stock}} units. Please schedule restock.",
    enabled: true,
  },
];

export const SEED_STAFF: StaffMember[] = [
  {
    id: "staff-1",
    name: "Store Owner (Demo)",
    email: "admin@brand-placeholder.in",
    role: "Owner",
    active: true,
    lastActive: "2026-12-09T03:00:00.000Z",
  },
  {
    id: "staff-2",
    name: "Dispatch Coordinator (Demo)",
    email: "ops@brand-placeholder.in",
    role: "Operations",
    active: true,
    lastActive: "2026-12-08T17:15:00.000Z",
  },
  {
    id: "staff-3",
    name: "Catalog Merchandiser (Demo)",
    email: "catalog@brand-placeholder.in",
    role: "Catalog Editor",
    active: true,
    lastActive: "2026-12-07T12:45:00.000Z",
  },
];

export const SEED_SETTINGS: StoreSettings = {
  brandName: BRAND_CONFIG.BRAND_NAME,
  tagline: BRAND_CONFIG.TAGLINE,
  phone: BRAND_CONFIG.PHONE,
  whatsapp: BRAND_CONFIG.WHATSAPP,
  email: BRAND_CONFIG.EMAIL,
  address: BRAND_CONFIG.ADDRESS,
  seoTitle: `${BRAND_CONFIG.BRAND_NAME} — Professional Salon & Beauty Supplies`,
  seoDescription: BRAND_CONFIG.DESCRIPTION,
  instagram: BRAND_CONFIG.SOCIAL.instagram,
  facebook: BRAND_CONFIG.SOCIAL.facebook,
  youtube: BRAND_CONFIG.SOCIAL.youtube,
  maintenanceMode: false,
};

export const SEED_INVENTORY_LOG: InventoryAdjustment[] = [
  {
    id: "inv-1",
    productId: "prod-17",
    productName: "Professional Salon Facial Tissues",
    sku: "SLN-170",
    type: "Stock In",
    delta: 12,
    previousStock: 0,
    newStock: 12,
    reason: "Initial salon opening stock count",
    actor: "Store Owner (Demo)",
    timestamp: "2026-11-15T10:00:00.000Z",
  },
  {
    id: "inv-2",
    productId: "prod-19",
    productName: "Professional Honey Wax for Hair Removal",
    sku: "SLN-190",
    type: "Stock In",
    delta: 10,
    previousStock: 0,
    newStock: 10,
    reason: "Initial salon opening stock count",
    actor: "Store Owner (Demo)",
    timestamp: "2026-11-15T10:05:00.000Z",
  },
];

export const SEED_ACTIVITY_LOG: ActivityLogEntry[] = [
  {
    id: "act-1",
    timestamp: "2026-12-08T10:30:00.000Z",
    actor: "Dispatch Coordinator (Demo)",
    module: "Orders",
    action: "Confirmed Order",
    detail: "Order SLN-2026-1003 moved to Confirmed",
  },
  {
    id: "act-2",
    timestamp: "2026-12-07T09:15:00.000Z",
    actor: "Dispatch Coordinator (Demo)",
    module: "Orders",
    action: "Marked Shipped",
    detail: "Order SLN-2026-1002 tracking TRK-DEMO-88459 added",
  },
  {
    id: "act-3",
    timestamp: "2026-12-05T15:00:00.000Z",
    actor: "Store Owner (Demo)",
    module: "Coupons",
    action: "Activated Coupon",
    detail: "SALON10 active for orders above ₹1,500",
  },
];
