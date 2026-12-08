"use client";

import React from "react";
import { useStore } from "@/lib/store/StoreProvider";
import { PolicyPage } from "@/lib/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PolicyPageView({ slug }: { slug: PolicyPage["slug"] }) {
  const { cms } = useStore();
  const policy = cms.policies.find((p) => p.slug === slug);

  if (!policy) return null;

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
        <SectionHeading
          eyebrow={`Updated ${policy.updatedAt}`}
          title={policy.title}
        />
        <div className="space-y-6 border border-[#E6D8C5] bg-[#F3E6D3] p-6 sm:p-8">
          {policy.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2 border-b border-[#E6D8C5] pb-5 last:border-none last:pb-0">
              <h2 className="font-display text-xl font-medium text-[#1B2F6B]">{sec.heading}</h2>
              <p className="text-sm leading-relaxed text-[#3A2A22]">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
