"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  const { cms } = useStore();

  return (
    <section className="border-b border-[#E6D8C5] bg-[#FBF5EC] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Demo Salon Feedback"
          title="Notes from Working Cabins"
          subtitle="Generic demonstration testimonials showcasing how studio partners review stock consistency."
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {cms.testimonials.map((t) => (
            <article
              key={t.id}
              className="flex flex-col justify-between border border-[#E6D8C5] bg-[#F3E6D3] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#D9962B]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-[#C9707F]" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#3A2A22]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-[#E6D8C5] pt-3">
                <p className="font-display text-base font-medium text-[#1B2F6B]">{t.label}</p>
                <p className="text-xs text-[#7A6A60]">{t.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
