export type SubTag = "Bridal" | "Professional" | "Bestseller" | "New";

export type CategorySlug =
  | "salon-bags-organizers"
  | "waxing-hair-removal"
  | "manicure-pedicure"
  | "hair-care-styling-tools"
  | "facial-kits-skin-care"
  | "spa-equipment"
  | "salon-consumables"
  | "scissors-grooming-tools";

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  skuSuffix: string;
  priceDelta: number;
  stock: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  serial: number;
  sku: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: CategorySlug;
  tags: SubTag[];
  /** Demo pricing in INR — clearly marked in Admin only */
  mrp: number;
  price: number;
  stock: number;
  lowStockThreshold: number;
  image: string;
  gallery: string[];
  status: "Active" | "Draft";
  featured: boolean;
  bestseller: boolean;
  variants: ProductVariant[];
  specs: ProductSpec[];
  seoTitle?: string;
  seoDescription?: string;
  unitLabel: string;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  variantLabel?: string;
  quantity: number;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Returned";

export type PaymentMethod = "UPI" | "Card" | "COD";

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  variantLabel?: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  salonName?: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Address;
  deliveryMethod: "Standard" | "Express";
  paymentMethod: PaymentMethod;
  paymentStatus: "Simulated Paid" | "Pending COD" | "Refunded";
  status: OrderStatus;
  trackingNumber?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  taxAmount: number;
  total: number;
  notes?: string;
  timeline: { status: OrderStatus; timestamp: string; note: string }[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  salonName?: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  blocked: boolean;
  notes: string;
  joinedAt: string;
  addresses: Address[];
}

export interface WholesaleEnquiry {
  id: string;
  createdAt: string;
  salonName: string;
  contactName: string;
  phone: string;
  email: string;
  city: string;
  monthlyBudget: string;
  categoriesInterested: string[];
  message: string;
  status: "New" | "Replied" | "Quoted" | "Closed";
  replyNote?: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percentage" | "flat";
  value: number;
  minOrder: number;
  usageLimit: number;
  usedCount: number;
  expiryDate: string;
  active: boolean;
  bannerText?: string;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  authorLabel: string;
  rating: number;
  title: string;
  comment: string;
  status: "Pending" | "Approved" | "Rejected";
  isDemoSeeded: boolean;
  reply?: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  coverImage: string;
  content: string[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface PolicyPage {
  slug: "shipping-returns" | "privacy" | "terms";
  title: string;
  updatedAt: string;
  sections: { heading: string; body: string }[];
}

export interface Testimonial {
  id: string;
  label: string;
  role: string;
  quote: string;
  rating: number;
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  announcementText: string;
}

export interface CmsContent {
  hero: HeroContent;
  blogPosts: BlogPost[];
  faqs: FaqItem[];
  policies: PolicyPage[];
  testimonials: Testimonial[];
}

export interface InventoryAdjustment {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  type: "Stock In" | "Stock Out" | "Audit";
  delta: number;
  previousStock: number;
  newStock: number;
  reason: string;
  actor: string;
  timestamp: string;
}

export interface ShippingZone {
  id: string;
  name: string;
  regions: string;
  standardRate: number;
  expressRate: number;
  estimatedDays: string;
  active: boolean;
}

export interface PaymentGatewayConfig {
  upiEnabled: boolean;
  cardEnabled: boolean;
  codEnabled: boolean;
  codFee: number;
  codMaxOrder: number;
  gstEnabled: boolean;
  gstPercent: number;
  freeShippingThreshold: number;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  channel: "Email" | "WhatsApp" | "SMS";
  trigger: string;
  subject: string;
  body: string;
  enabled: boolean;
}

export type AdminRole = "Owner" | "Operations" | "Catalog Editor" | "Support";

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  active: boolean;
  lastActive: string;
}

export interface StoreSettings {
  brandName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  logoDataUrl?: string;
  seoTitle: string;
  seoDescription: string;
  instagram: string;
  facebook: string;
  youtube: string;
  maintenanceMode: boolean;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  module: string;
  action: string;
  detail: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  salonName?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error";
}
