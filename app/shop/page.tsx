import React from "react";
import { buildMetadata } from "@/lib/utils/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShopCatalogView } from "@/components/shop/ShopCatalogView";

export const metadata = buildMetadata({
  title: "Shop All Salon Supplies",
  description:
    "Browse professional salon bags, waxing heaters, honey & rice waxes, bridal facial kits, manicure spa sets, and daily salon consumables.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Complete Catalogue"
          title="All Salon & Beauty Supplies"
          subtitle="Filter by station category, tag, or price ceiling—all prices shown in INR."
        />
        <ShopCatalogView />
      </div>
    </section>
  );
}
