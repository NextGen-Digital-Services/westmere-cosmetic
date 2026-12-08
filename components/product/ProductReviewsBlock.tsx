"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { storeApi } from "@/lib/api/storeApi";
import { useStore } from "@/lib/store/StoreProvider";
import { Product } from "@/lib/types";
import { formatDateShort } from "@/lib/utils/format";

export function ProductReviewsBlock({ product }: { product: Product }) {
  const { toast } = useStore();
  const [reviews, setReviews] = useState(() => storeApi.getReviewsForProduct(product.id));
  const [authorLabel, setAuthorLabel] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !comment.trim()) return;
    storeApi.submitReview({
      id: `rev-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      authorLabel: authorLabel.trim() || "Verified Salon Visitor (Demo)",
      rating,
      title: title.trim(),
      comment: comment.trim(),
      status: "Approved",
      isDemoSeeded: false,
      createdAt: new Date().toISOString(),
    });
    setReviews(storeApi.getReviewsForProduct(product.id));
    setAuthorLabel("");
    setTitle("");
    setComment("");
    toast("Review Submitted", "Visible immediately and manageable in Admin Reviews.", "success");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <h3 className="font-display text-2xl font-medium text-[#1B2F6B]">
          Product Notes & Demo Reviews ({reviews.length})
        </h3>
        {reviews.length === 0 ? (
          <p className="border border-[#E6D8C5] bg-[#F3E6D3] p-5 text-sm text-[#7A6A60]">
            No reviews yet for this SKU. Leave the first studio review.
          </p>
        ) : (
          reviews.map((r) => (
            <article key={r.id} className="border border-[#E6D8C5] bg-[#FBF5EC] p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-[#D9962B]">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-[#7A6A60]">{formatDateShort(r.createdAt)}</span>
              </div>
              <h4 className="mt-2 font-display text-lg font-medium text-[#1B2F6B]">{r.title}</h4>
              <p className="mt-1 text-sm text-[#3A2A22]">{r.comment}</p>
              <p className="mt-2 text-xs text-[#7A6A60]">{r.authorLabel}</p>
              {r.reply ? (
                <div className="mt-3 border-l-2 border-[#D9962B] bg-[#F3E6D3] p-3 text-xs text-[#3A2A22]">
                  <strong>Store Reply:</strong> {r.reply}
                </div>
              ) : null}
            </article>
          ))
        )}
      </div>

      <form
        onSubmit={submit}
        className="space-y-4 border border-[#E6D8C5] bg-[#F3E6D3] p-6 lg:col-span-5"
      >
        <h4 className="font-display text-xl font-medium text-[#1B2F6B]">Write a Review</h4>
        <input
          type="text"
          value={authorLabel}
          onChange={(e) => setAuthorLabel(e.target.value)}
          placeholder="Your Salon / Name (optional)"
          className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm"
        />
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[#3A2A22]">Rating:</span>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              aria-label={`Rate ${n} stars`}
              className="p-1 text-[#D9962B]"
            >
              <Star className={`h-4 w-4 ${n <= rating ? "fill-current" : ""}`} />
            </button>
          ))}
        </div>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Review headline"
          className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm"
        />
        <textarea
          required
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share how this supply works in your cabin..."
          className="w-full border border-[#E6D8C5] bg-[#FBF5EC] p-3 text-sm"
        />
        <button
          type="submit"
          className="min-h-[44px] w-full bg-[#1B2F6B] text-xs font-semibold uppercase tracking-widest text-[#FBF5EC] hover:bg-[#142456]"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
}
