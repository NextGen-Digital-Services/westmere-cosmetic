import React from "react";
import { notFound } from "next/navigation";
import { SEED_PRODUCTS } from "@/lib/data/products";
import { buildMetadata, buildProductJsonLd } from "@/lib/utils/seo";
import { ProductDetailView } from "@/components/product/ProductDetailView";

export async function generateStaticParams() {
  return SEED_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = SEED_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  return buildMetadata({
    title: product.seoTitle ?? product.name,
    description: product.seoDescription ?? product.shortDescription,
    path: `/product/${product.slug}`,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const seed = SEED_PRODUCTS.find((p) => p.slug === slug);
  if (!seed) notFound();

  const jsonLd = buildProductJsonLd(seed);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailView slug={slug} />
    </>
  );
}
