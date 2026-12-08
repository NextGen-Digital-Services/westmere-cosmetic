"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function FaqPage() {
  const { cms } = useStore();
  const [openId, setOpenId] = useState<string | null>(cms.faqs[0]?.id ?? null);

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Help Centre"
          title="Frequently Asked Questions"
          subtitle="Answers covering simulated checkout, shipping thresholds, equipment care, and returns."
        />

        <div className="divide-y divide-[#E6D8C5] border border-[#E6D8C5] bg-[#F3E6D3]">
          {cms.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div>
                    <span className="micro-label text-[#C9707F]">{faq.category}</span>
                    <p className="mt-0.5 font-display text-lg font-medium text-[#1B2F6B]">
                      {faq.question}
                    </p>
                  </div>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen ? (
                  <div className="border-t border-[#E6D8C5] bg-[#FBF5EC] px-5 py-4 text-sm leading-relaxed text-[#3A2A22]">
                    {faq.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
