import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/lib/brand";
import { Product } from "@/lib/types";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle = `${title} | ${BRAND_CONFIG.BRAND_NAME}`;
  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      url: `${BRAND_CONFIG.SITE_URL}${path}`,
      siteName: BRAND_CONFIG.BRAND_NAME,
      type: "website",
    },
  };
}

export function buildProductJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    image: product.image ? `${BRAND_CONFIG.SITE_URL}${product.image}` : undefined,
    description: product.shortDescription,
    offers: {
      "@type": "Offer",
      priceCurrency: BRAND_CONFIG.CURRENCY_CODE,
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };
}
