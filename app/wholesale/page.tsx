"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store/StoreProvider";
import { storeApi } from "@/lib/api/storeApi";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function WholesalePage() {
  const { categories, toast } = useStore();
  const [salonName, setSalonName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("₹15,000 – ₹30,000");
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleCat = (name: string) => {
    setSelectedCats((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    storeApi.submitWholesaleEnquiry({
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      salonName,
      contactName,
      phone,
      email,
      city,
      monthlyBudget: budget,
      categoriesInterested: selectedCats,
      message,
      status: "New",
    });
    setSubmitted(true);
    toast("Enquiry Submitted", "View and reply inside Admin Wholesale Enquiries.", "success");
  };

  return (
    <section className="bg-[#FBF5EC] py-12 lg:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <SectionHeading
            eyebrow="B2B Parlour Desk"
            title="Bulk & Salon Supply Enquiries"
            subtitle="Request studio pricing for recurring waxing stock, disposable bed sheets, gowns, facial boxes, and equipment kits."
          />
          <div className="space-y-3 border border-[#E6D8C5] bg-[#F3E6D3] p-6 text-sm text-[#3A2A22]">
            <p className="font-display text-lg font-medium text-[#1B2F6B]">Who this is for</p>
            <p>Working beauty parlours, unisex salons, bridal makeup studios, and cosmetology academies.</p>
            <p className="text-xs text-[#7A6A60]">
              Submitted requests are saved locally and appear immediately inside the Admin Panel Enquiries inbox.
            </p>
          </div>
        </div>

        <div className="border border-[#E6D8C5] bg-[#F3E6D3] p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="space-y-4 py-10 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#1B2F6B]" />
              <h2 className="font-display text-2xl text-[#1B2F6B]">Wholesale Enquiry Logged</h2>
              <p className="text-sm text-[#3A2A22]">
                Your request for <strong>{salonName}</strong> is ready for review inside Admin → Wholesale Enquiries.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setSalonName("");
                  setMessage("");
                }}
                className="min-h-[44px] bg-[#1B2F6B] px-6 text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input required value={salonName} onChange={(e) => setSalonName(e.target.value)} placeholder="Salon / Studio Name" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
                <input required value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Contact Person" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
                <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
                <select value={budget} onChange={(e) => setBudget(e.target.value)} aria-label="Monthly order budget" className="h-11 border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm">
                  <option>Under ₹15,000</option>
                  <option>₹15,000 – ₹30,000</option>
                  <option>₹30,000 – ₹75,000</option>
                  <option>₹75,000+</option>
                </select>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-[#3A2A22]">Categories Interested In</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => {
                    const active = selectedCats.includes(c.name);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleCat(c.name)}
                        className={`min-h-[36px] border px-3 text-xs ${
                          active ? "border-[#1B2F6B] bg-[#1B2F6B] text-[#FBF5EC]" : "border-[#E6D8C5] bg-[#FBF5EC]"
                        }`}
                      >
                        {c.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="List quantities or items needed (e.g., honey wax tins, bridal kits, disposable bed sheets)..."
                className="w-full border border-[#E6D8C5] bg-[#FBF5EC] p-3 text-sm"
              />
              <button type="submit" className="min-h-[48px] w-full bg-[#1B2F6B] text-xs font-semibold uppercase tracking-widest text-[#FBF5EC] hover:bg-[#142456]">
                Submit Wholesale Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
