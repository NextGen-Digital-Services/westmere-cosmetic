import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/lib/brand";
import { SEED_CATEGORIES } from "@/lib/data/categories";
import { SEED_PRODUCTS } from "@/lib/data/products";
import { SEED_CMS } from "@/lib/data/seedCms";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/wholesale",
    "/about",
    "/contact",
    "/faq",
    "/blog",
    "/track-order",
    "/shipping-returns",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${BRAND_CONFIG.SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = SEED_CATEGORIES.map((c) => ({
    url: `${BRAND_CONFIG.SITE_URL}/categories/${c.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = SEED_PRODUCTS.map((p) => ({
    url: `${BRAND_CONFIG.SITE_URL}/product/${p.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = SEED_CMS.blogPosts.map((b) => ({
    url: `${BRAND_CONFIG.SITE_URL}/blog/${b.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes];
}
