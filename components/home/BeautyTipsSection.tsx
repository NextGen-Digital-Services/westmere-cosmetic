"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

export function BeautyTipsSection() {
  const { cms } = useStore();
  const posts = cms.blogPosts.slice(0, 3);

  return (
    <section className="border-b border-[#E6D8C5] bg-[#F7DADC] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Salon Journal"
          title="Beauty Tips & Cabin Guides"
          subtitle="Practical checklists on waxing setup, bridal facial sequencing, and mobile kit packing."
          action={
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 border-b border-[#1B2F6B] pb-1 text-xs font-semibold uppercase tracking-widest text-[#1B2F6B]"
            >
              Read All Articles <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex flex-col border border-[#E6D8C5] bg-[#FBF5EC]"
            >
              <div className="relative aspect-[16/10] w-full border-b border-[#E6D8C5] bg-[#F3E6D3]">
                <ProductImageTile src={post.coverImage} alt={post.title} />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="micro-label text-[#C9707F]">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#1B2F6B] group-hover:text-[#142456]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#7A6A60]">{post.excerpt}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
