"use client";

import React, { useState } from "react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { NotificationTemplate } from "@/lib/types";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminNotificationsPage() {
  const { darkMode, session } = useAdmin();
  const { toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [templates, setTemplates] = useState<NotificationTemplate[]>(() => adminApi.getNotifications());

  const save = () => {
    adminApi.saveNotifications(templates, session?.name);
    toast("Templates Saved", "Notification templates stored locally.", "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Messaging UI</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Notifications & Templates</h1>
        </div>
        <button type="button" onClick={save} className="min-h-[42px] bg-[#D9962B] px-5 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
          Save Templates
        </button>
      </div>

      <div className="space-y-4">
        {templates.map((tpl, idx) => (
          <div key={tpl.id} className={`space-y-3 border p-5 text-xs ${pal.card}`}>
            <div className="flex items-center justify-between">
              <div>
                <span className="bg-[#F4DDA8] px-2 py-0.5 text-[10px] font-semibold text-[#3A2A22]">{tpl.channel}</span>
                <h2 className="mt-1 font-display text-lg font-medium">{tpl.name}</h2>
                <p className={pal.muted}>Trigger: {tpl.trigger}</p>
              </div>
              <label className="flex items-center gap-2 font-semibold">
                <input type="checkbox" checked={tpl.enabled} onChange={(e) => {
                  const next = [...templates];
                  next[idx] = { ...tpl, enabled: e.target.checked };
                  setTemplates(next);
                }} /> Enabled
              </label>
            </div>
            <input value={tpl.subject} onChange={(e) => {
              const next = [...templates];
              next[idx] = { ...tpl, subject: e.target.value };
              setTemplates(next);
            }} className={`h-10 w-full border px-3 ${pal.input}`} />
            <textarea rows={2} value={tpl.body} onChange={(e) => {
              const next = [...templates];
              next[idx] = { ...tpl, body: e.target.value };
              setTemplates(next);
            }} className={`w-full border p-2.5 ${pal.input}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
