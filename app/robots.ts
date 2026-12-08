import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/lib/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin"],
      },
    ],
    sitemap: `${BRAND_CONFIG.SITE_URL}/sitemap.xml`,
  };
}
