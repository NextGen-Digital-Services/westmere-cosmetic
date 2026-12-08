"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { ProductImageTile } from "@/components/ui/ProductImageTile";

export default function BlogDetailPage() {
  const params = useParams<{ slug: string }>();
  const { cms } = useStore();
  const post = cms.blogPosts.find((p) => p.slug === params?.slug);

  if (!post) {
    return (
      <section className="px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-[#1B2F6B]">Article not found</h1>
        <Link href="/blog" className="mt-4 inline-block bg-[#1B2F6B] px-6 py-3 text-xs uppercase text-[#FBF5EC]">
          All Articles
        </Link>
      </section>
    );
  }

  return (
    <article className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Beauty Tips
        </Link>
        <p className="micro-label text-[#C9707F]">
          {post.category} · {post.readTime} · {post.publishedAt}
        </p>
        <h1 className="font-display text-3xl font-medium leading-tight text-[#1B2F6B] sm:text-4xl">
          {post.title}
        </h1>
        <div className="relative aspect-[16/9] w-full border border-[#E6D8C5] bg-[#F3E6D3]">
          <ProductImageTile src={post.coverImage} alt={post.title} />
        </div>
        <div className="space-y-4 border-t border-[#E6D8C5] pt-6 text-base leading-relaxed text-[#3A2A22]">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
