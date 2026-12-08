import React from "react";
import { notFound } from "next/navigation";
import { SEED_CATEGORIES } from "@/lib/data/categories";
import { buildMetadata } from "@/lib/utils/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShopCatalogView } from "@/components/shop/ShopCatalogView";
import { CategorySlug } from "@/lib/types";

export async function generateStaticParams() {
  return SEED_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = SEED_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return {};
  return buildMetadata({
    title: cat.name,
    description: cat.description,
    path: `/categories/${cat.slug}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = SEED_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Salon Division"
          title={cat.name}
          subtitle={cat.description}
        />
        <ShopCatalogView initialCategory={cat.slug as CategorySlug} hideCategorySelect />
      </div>
    </section>
  );
}
