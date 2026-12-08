import {
  LayoutDashboard,
  Package,
  FolderTree,
  Boxes,
  ShoppingCart,
  Users,
  MessageSquareMore,
  TicketPercent,
  Star,
  FileEdit,
  BarChart3,
  Truck,
  CreditCard,
  Bell,
  ShieldCheck,
  Settings,
  History,
  LucideIcon,
} from "lucide-react";
import { AdminRole } from "@/lib/types";

export interface AdminNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  roles: AdminRole[];
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, roles: ["Owner", "Operations", "Catalog Editor", "Support"] },
  { href: "/admin/products", label: "Products", icon: Package, roles: ["Owner", "Catalog Editor", "Operations"] },
  { href: "/admin/categories", label: "Categories", icon: FolderTree, roles: ["Owner", "Catalog Editor"] },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes, roles: ["Owner", "Operations", "Catalog Editor"] },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart, roles: ["Owner", "Operations", "Support"] },
  { href: "/admin/customers", label: "Customers", icon: Users, roles: ["Owner", "Operations", "Support"] },
  { href: "/admin/enquiries", label: "Wholesale", icon: MessageSquareMore, roles: ["Owner", "Operations", "Support"] },
  { href: "/admin/coupons", label: "Coupons", icon: TicketPercent, roles: ["Owner", "Operations"] },
  { href: "/admin/reviews", label: "Reviews", icon: Star, roles: ["Owner", "Catalog Editor", "Support"] },
  { href: "/admin/cms", label: "Content / CMS", icon: FileEdit, roles: ["Owner", "Catalog Editor"] },
  { href: "/admin/reports", label: "Reports", icon: BarChart3, roles: ["Owner", "Operations"] },
  { href: "/admin/shipping-tax", label: "Shipping & Tax", icon: Truck, roles: ["Owner", "Operations"] },
  { href: "/admin/payments", label: "Payments", icon: CreditCard, roles: ["Owner"] },
  { href: "/admin/notifications", label: "Notifications", icon: Bell, roles: ["Owner", "Operations"] },
  { href: "/admin/staff", label: "Staff & Roles", icon: ShieldCheck, roles: ["Owner"] },
  { href: "/admin/settings", label: "Settings", icon: Settings, roles: ["Owner"] },
  { href: "/admin/activity", label: "Activity Log", icon: History, roles: ["Owner", "Operations"] },
];
