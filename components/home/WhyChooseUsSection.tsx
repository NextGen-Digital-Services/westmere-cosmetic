import React from "react";
import { ShieldCheck, Layers, PackageCheck, MessageSquareText } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PILLARS = [
  {
    icon: Layers,
    title: "Station-by-Station Range",
    body: "Organize waxing, manicure-pedicure, bridal facials, hair spa, and consumables from one single-source list.",
  },
  {
    icon: PackageCheck,
    title: "Live Inventory Visibility",
    body: "Stock quantities sync directly with the Admin Inventory module so teams see real unit availability.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene-First Consumables",
    body: "Single-use bed sheets, client treatment gowns, powder-free black nitrile gloves, and wooden spatulas.",
  },
  {
    icon: MessageSquareText,
    title: "Direct Parlour Quotations",
    body: "Dedicated wholesale enquiry desk for salons setting up new cabins or scheduling monthly replenishment.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="border-b border-[#E6D8C5] bg-[#F7DADC] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Built for Working Studios"
          title="Why Salons Stock With Us"
          subtitle="Focused assortment without clutter—every item matches real treatment room workflows."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col border border-[#E6D8C5] bg-[#FBF5EC] p-6">
                  <div className="flex h-11 w-11 items-center justify-center bg-[#1B2F6B] text-[#F4DDA8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium text-[#1B2F6B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#7A6A60]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
