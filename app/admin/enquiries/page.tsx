"use client";

import React, { useState } from "react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { WholesaleEnquiry } from "@/lib/types";
import { formatDateShort } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

const REPLY_TEMPLATE =
  "Thank you for contacting our salon wholesale desk. Please find our tier quote attached for your monthly supply requirement.";

export default function AdminEnquiriesPage() {
  const { darkMode, session } = useAdmin();
  const { toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [enquiries, setEnquiries] = useState<WholesaleEnquiry[]>(() => adminApi.getEnquiries());
  const [replyNotes, setReplyNotes] = useState<Record<string, string>>({});

  const updateStatus = (id: string, status: WholesaleEnquiry["status"], customReply?: string) => {
    const next = enquiries.map((e) =>
      e.id === id ? { ...e, status, replyNote: customReply ?? e.replyNote } : e
    );
    setEnquiries(next);
    adminApi.saveEnquiries(next, session?.name);
    toast("Enquiry Updated", `Marked as ${status}`, "success");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="micro-label text-[#C9707F]">B2B Inbox</p>
        <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>
          Wholesale / Salon Enquiries ({enquiries.length})
        </h1>
      </div>

      <div className="space-y-4">
        {enquiries.map((enq) => (
          <article key={enq.id} className={`space-y-3 border p-5 text-xs ${pal.card}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-xl font-medium">{enq.salonName}</p>
                <p className={pal.muted}>
                  {enq.contactName} · {enq.city} · {enq.phone} · {enq.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-[#F4DDA8] px-2.5 py-1 font-semibold text-[#3A2A22]">{enq.status}</span>
                <span className={pal.muted}>{formatDateShort(enq.createdAt)}</span>
              </div>
            </div>

            <p className="text-sm">{enq.message}</p>
            <p className={pal.muted}>
              Budget: <strong>{enq.monthlyBudget}</strong> · Interests: {enq.categoriesInterested.join(", ") || "General"}
            </p>

            <div className="flex flex-col gap-2 border-t pt-3 sm:flex-row">
              <input
                value={replyNotes[enq.id] ?? enq.replyNote ?? REPLY_TEMPLATE}
                onChange={(e) => setReplyNotes({ ...replyNotes, [enq.id]: e.target.value })}
                className={`h-10 flex-1 border px-3 ${pal.input}`}
              />
              <button
                type="button"
                onClick={() => updateStatus(enq.id, "Replied", replyNotes[enq.id] ?? REPLY_TEMPLATE)}
                className="bg-[#1B2F6B] px-4 py-2 font-semibold text-[#FBF5EC]"
              >
                Save Reply
              </button>
              <button
                type="button"
                onClick={() => updateStatus(enq.id, "Quoted", replyNotes[enq.id] ?? REPLY_TEMPLATE)}
                className="bg-[#D9962B] px-4 py-2 font-semibold text-[#1B2F6B]"
              >
                Convert to Quotation
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
