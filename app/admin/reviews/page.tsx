"use client";

import React, { useState } from "react";
import { Check, X, Star } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { Review } from "@/lib/types";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminReviewsPage() {
  const { darkMode, session } = useAdmin();
  const { toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [reviews, setReviews] = useState<Review[]>(() => adminApi.getReviews());
  const [replies, setReplies] = useState<Record<string, string>>({});

  const persist = (next: Review[]) => {
    setReviews(next);
    adminApi.saveReviews(next, session?.name);
  };

  const setStatus = (id: string, status: Review["status"]) => {
    persist(reviews.map((r) => (r.id === id ? { ...r, status } : r)));
    toast("Review Moderated", `Marked ${status}`, "success");
  };

  const saveReply = (id: string) => {
    const text = replies[id] ?? "";
    if (!text.trim()) return;
    persist(reviews.map((r) => (r.id === id ? { ...r, reply: text.trim() } : r)));
    toast("Reply Published", "Visible on product page.", "success");
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="micro-label text-[#C9707F]">Moderation</p>
        <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Reviews ({reviews.length})</h1>
      </div>

      <div className="space-y-4">
        {reviews.map((r) => (
          <article key={r.id} className={`space-y-3 border p-5 text-xs ${pal.card}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{r.productName}</span>
                {r.isDemoSeeded ? (
                  <span className="bg-[#F4DDA8] px-2 py-0.5 text-[10px] font-semibold text-[#3A2A22]">
                    Demo Seeded Review
                  </span>
                ) : null}
              </div>
              <span className="font-semibold">{r.status}</span>
            </div>

            <div className="flex items-center gap-1 text-[#D9962B]">
              {Array.from({ length: r.rating }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="font-semibold">{r.title}</p>
            <p>{r.comment}</p>
            <p className={pal.muted}>By {r.authorLabel}</p>

            <div className="flex flex-wrap items-center gap-2 border-t pt-3">
              <button type="button" onClick={() => setStatus(r.id, "Approved")} className="inline-flex items-center gap-1 bg-[#1B2F6B] px-3 py-1.5 text-[#FBF5EC]">
                <Check className="h-3.5 w-3.5" /> Approve
              </button>
              <button type="button" onClick={() => setStatus(r.id, "Rejected")} className="inline-flex items-center gap-1 bg-[#C9707F] px-3 py-1.5 text-[#FBF5EC]">
                <X className="h-3.5 w-3.5" /> Reject
              </button>
              <input
                value={replies[r.id] ?? r.reply ?? ""}
                onChange={(e) => setReplies({ ...replies, [r.id]: e.target.value })}
                placeholder="Write store reply..."
                className={`h-9 min-w-[200px] flex-1 border px-3 ${pal.input}`}
              />
              <button type="button" onClick={() => saveReply(r.id)} className="bg-[#D9962B] px-3 py-1.5 font-semibold text-[#1B2F6B]">
                Reply
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
