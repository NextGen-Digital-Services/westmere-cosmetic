"use client";

import React, { useState } from "react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { CmsContent } from "@/lib/types";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

export default function AdminCmsPage() {
  const { darkMode, session } = useAdmin();
  const { refreshCatalog, toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [cms, setCms] = useState<CmsContent>(() => adminApi.getCms());
  const [tab, setTab] = useState<"hero" | "blog" | "faqs" | "policies" | "testimonials">("hero");

  const saveAll = () => {
    adminApi.saveCms(cms, session?.name);
    refreshCatalog();
    toast("CMS Saved", "Storefront content updated immediately.", "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="micro-label text-[#C9707F]">Editorial & Pages</p>
          <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Content / CMS</h1>
        </div>
        <button type="button" onClick={saveAll} className="min-h-[42px] bg-[#D9962B] px-5 text-xs font-semibold uppercase tracking-wider text-[#1B2F6B]">
          Save All CMS Changes
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["hero", "blog", "faqs", "policies", "testimonials"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`min-h-[38px] border px-4 text-xs font-semibold uppercase ${
              tab === t ? "border-[#D9962B] bg-[#D9962B] text-[#1B2F6B]" : pal.border
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "hero" ? (
        <div className={`space-y-3 border p-5 text-xs ${pal.card}`}>
          <label className="block font-semibold">Announcement Bar</label>
          <input value={cms.hero.announcementText} onChange={(e) => setCms({ ...cms, hero: { ...cms.hero, announcementText: e.target.value } })} className={`h-10 w-full border px-3 ${pal.input}`} />
          <label className="block font-semibold">Hero Headline</label>
          <input value={cms.hero.headline} onChange={(e) => setCms({ ...cms, hero: { ...cms.hero, headline: e.target.value } })} className={`h-10 w-full border px-3 ${pal.input}`} />
          <label className="block font-semibold">Hero Subheadline</label>
          <textarea rows={3} value={cms.hero.subheadline} onChange={(e) => setCms({ ...cms, hero: { ...cms.hero, subheadline: e.target.value } })} className={`w-full border p-3 ${pal.input}`} />
        </div>
      ) : null}

      {tab === "blog" ? (
        <div className="space-y-4">
          {cms.blogPosts.map((post, idx) => (
            <div key={post.id} className={`space-y-2 border p-4 text-xs ${pal.card}`}>
              <input value={post.title} onChange={(e) => {
                const next = [...cms.blogPosts];
                next[idx] = { ...post, title: e.target.value };
                setCms({ ...cms, blogPosts: next });
              }} className={`h-10 w-full border px-3 font-semibold ${pal.input}`} />
              <textarea rows={2} value={post.excerpt} onChange={(e) => {
                const next = [...cms.blogPosts];
                next[idx] = { ...post, excerpt: e.target.value };
                setCms({ ...cms, blogPosts: next });
              }} className={`w-full border p-2.5 ${pal.input}`} />
            </div>
          ))}
        </div>
      ) : null}

      {tab === "faqs" ? (
        <div className="space-y-4">
          {cms.faqs.map((f, idx) => (
            <div key={f.id} className={`space-y-2 border p-4 text-xs ${pal.card}`}>
              <input value={f.question} onChange={(e) => {
                const next = [...cms.faqs];
                next[idx] = { ...f, question: e.target.value };
                setCms({ ...cms, faqs: next });
              }} className={`h-10 w-full border px-3 font-semibold ${pal.input}`} />
              <textarea rows={2} value={f.answer} onChange={(e) => {
                const next = [...cms.faqs];
                next[idx] = { ...f, answer: e.target.value };
                setCms({ ...cms, faqs: next });
              }} className={`w-full border p-2.5 ${pal.input}`} />
            </div>
          ))}
        </div>
      ) : null}

      {tab === "policies" ? (
        <div className="space-y-4">
          {cms.policies.map((pol, idx) => (
            <div key={pol.slug} className={`space-y-2 border p-4 text-xs ${pal.card}`}>
              <p className="font-semibold">{pol.title}</p>
              <textarea rows={3} value={pol.sections[0]?.body ?? ""} onChange={(e) => {
                const next = [...cms.policies];
                const secs = [...pol.sections];
                secs[0] = { ...secs[0], body: e.target.value };
                next[idx] = { ...pol, sections: secs };
                setCms({ ...cms, policies: next });
              }} className={`w-full border p-2.5 ${pal.input}`} />
            </div>
          ))}
        </div>
      ) : null}

      {tab === "testimonials" ? (
        <div className="space-y-4">
          {cms.testimonials.map((t, idx) => (
            <div key={t.id} className={`space-y-2 border p-4 text-xs ${pal.card}`}>
              <input value={t.label} onChange={(e) => {
                const next = [...cms.testimonials];
                next[idx] = { ...t, label: e.target.value };
                setCms({ ...cms, testimonials: next });
              }} className={`h-10 w-full border px-3 font-semibold ${pal.input}`} />
              <textarea rows={2} value={t.quote} onChange={(e) => {
                const next = [...cms.testimonials];
                next[idx] = { ...t, quote: e.target.value };
                setCms({ ...cms, testimonials: next });
              }} className={`w-full border p-2.5 ${pal.input}`} />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
