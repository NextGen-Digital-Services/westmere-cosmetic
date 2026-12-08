"use client";

import React, { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_CONFIG } from "@/lib/brand";

export default function ContactPage() {
  const { settings, toast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast("Message Received (Demo)", `Thank you ${name}. This is a simulated form.`, "success");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const waHref = `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`;

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact Our Supply Desk"
          subtitle="Placeholder contact details configured in /lib/brand.ts and editable inside Admin Settings."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="space-y-4 border border-[#E6D8C5] bg-[#F3E6D3] p-6 text-sm text-[#3A2A22]">
              <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-[#1B2F6B]" />{settings.address}</p>
              <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#1B2F6B]" />{settings.phone}</p>
              <p className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#1B2F6B]" />{settings.email}</p>
              <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-[#1B2F6B]" />{BRAND_CONFIG.HOURS}</p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#1B2F6B] text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]"
              >
                <MessageCircle className="h-4 w-4 text-[#F4DDA8]" /> Chat on WhatsApp
              </a>
            </div>

            <div className="flex aspect-[16/10] flex-col items-center justify-center border border-[#E6D8C5] bg-[#F7DADC] p-6 text-center">
              <MapPin className="h-6 w-6 text-[#1B2F6B]" />
              <p className="mt-2 font-display text-lg text-[#1B2F6B]">Supply Showroom Map Placeholder</p>
              <p className="mt-1 text-xs text-[#7A6A60]">{settings.address}</p>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4 border border-[#E6D8C5] bg-[#F3E6D3] p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl text-[#1B2F6B]">Send a Message</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your Email" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
            </div>
            <input required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject (e.g., Order Support, Equipment Spec)" className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
            <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we assist your salon?" className="w-full border border-[#E6D8C5] bg-[#FBF5EC] p-3 text-sm" />
            <button type="submit" className="min-h-[48px] bg-[#1B2F6B] px-8 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
