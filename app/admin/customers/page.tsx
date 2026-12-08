"use client";

import React, { useState } from "react";
import { ShieldBan, ShieldCheck, X } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { Customer } from "@/lib/types";
import { formatDateShort, formatINR } from "@/lib/utils/format";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminCustomersPage() {
  const { darkMode, session } = useAdmin();
  const { toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [customers, setCustomers] = useState<Customer[]>(() => adminApi.getCustomers());
  const [selected, setSelected] = useState<Customer | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const orders = adminApi.getOrders();

  const persist = (next: Customer[]) => {
    setCustomers(next);
    adminApi.saveCustomers(next, session?.name);
  };

  const toggleBlock = (id: string) => {
    const next = customers.map((c) => (c.id === id ? { ...c, blocked: !c.blocked } : c));
    persist(next);
    setSelected(next.find((c) => c.id === id) ?? null);
    toast("Customer Updated", "Account access status updated.");
  };

  const saveNote = () => {
    if (!selected) return;
    const next = customers.map((c) => (c.id === selected.id ? { ...c, notes: noteDraft } : c));
    persist(next);
    setSelected({ ...selected, notes: noteDraft });
    toast("Note Saved", "Customer profile note updated.", "success");
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="micro-label text-[#C9707F]">Accounts</p>
        <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Customers ({customers.length})</h1>
      </div>

      <div className={`divide-y border ${pal.card}`}>
        {customers.map((c) => (
          <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 p-4 text-xs">
            <div>
              <p className="font-semibold">{c.name} {c.blocked ? <span className="bg-[#C9707F] px-2 py-0.5 text-[10px] text-[#FBF5EC]">Blocked</span> : null}</p>
              <p className={pal.muted}>{c.salonName ?? "Independent"} · {c.city} · {c.email}</p>
            </div>
            <div className="flex items-center gap-4">
              <span>{c.totalOrders} orders · <strong>{formatINR(c.totalSpent)}</strong></span>
              <button
                type="button"
                onClick={() => {
                  setSelected(c);
                  setNoteDraft(c.notes);
                }}
                className="bg-[#1B2F6B] px-3 py-1.5 text-[#FBF5EC]"
              >
                Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[80] flex justify-end bg-black/50" onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className={`h-full w-full max-w-md space-y-5 overflow-y-auto border-l p-6 ${pal.surface}`}>
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className={`font-display text-2xl ${pal.heading}`}>{selected.name}</h2>
              <button type="button" onClick={() => setSelected(null)} className="p-2"><X className="h-4 w-4" /></button>
            </div>
            <div className={`space-y-1 border p-4 text-xs ${pal.card}`}>
              <p><strong>Salon:</strong> {selected.salonName}</p>
              <p><strong>Phone:</strong> {selected.phone}</p>
              <p><strong>Joined:</strong> {formatDateShort(selected.joinedAt)}</p>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-semibold">Internal Notes</p>
              <textarea rows={3} value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} className={`w-full border p-2.5 ${pal.input}`} />
              <div className="flex gap-2">
                <button type="button" onClick={saveNote} className="bg-[#D9962B] px-4 py-2 font-semibold text-[#1B2F6B]">Save Note</button>
                <button type="button" onClick={() => toggleBlock(selected.id)} className="inline-flex items-center gap-1.5 border px-4 py-2">
                  {selected.blocked ? <ShieldCheck className="h-3.5 w-3.5" /> : <ShieldBan className="h-3.5 w-3.5" />}
                  {selected.blocked ? "Unblock" : "Block"}
                </button>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-semibold">Order History</p>
              {orders.filter((o) => o.customerId === selected.id).map((o) => (
                <div key={o.id} className={`flex justify-between border p-3 ${pal.card}`}>
                  <span>{o.orderNumber} · {o.status}</span>
                  <strong>{formatINR(o.total)}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
