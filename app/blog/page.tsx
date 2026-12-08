"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

export default function BlogPage() {
  const { cms } = useStore();

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Beauty Tips & Salon Guides"
          title="The Cabin Playbook"
          subtitle="Practical treatment room workflows written for waxing stations, bridal rooms, and mobile kits."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {cms.blogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group grid grid-cols-1 border border-[#E6D8C5] bg-[#F3E6D3] sm:grid-cols-12"
            >
              <div className="relative aspect-square border-b border-[#E6D8C5] bg-[#FBF5EC] sm:col-span-5 sm:border-b-0 sm:border-r">
                <ProductImageTile src={post.coverImage} alt={post.title} />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <p className="micro-label text-[#C9707F]">
                    {post.category} · {post.readTime}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-medium text-[#1B2F6B]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#7A6A60]">{post.excerpt}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
