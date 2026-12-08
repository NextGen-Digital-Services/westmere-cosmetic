"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store/StoreProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function LoginPage() {
  const router = useRouter();
  const { loginUser, toast } = useStore();
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [name, setName] = useState("");
  const [salonName, setSalonName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "forgot") {
      toast("Reset Link Simulated", `Mock reset notice sent for ${email}.`, "success");
      setMode("login");
      return;
    }
    loginUser({
      id: `user-${Date.now()}`,
      name: name.trim() || "Salon Partner (Demo)",
      email: email.trim(),
      phone: phone.trim() || "+91 90000 00000",
      salonName: salonName.trim() || "Partner Studio",
    });
    toast("Signed In (Demo)", "Account state saved in browser storage.", "success");
    router.push("/account");
  };

  return (
    <section className="bg-[#FBF5EC] px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-md space-y-6 border border-[#E6D8C5] bg-[#F3E6D3] p-6 sm:p-8">
        <SectionHeading
          eyebrow="Mock Customer Auth"
          title={mode === "login" ? "Sign In" : mode === "register" ? "Create Salon Account" : "Reset Password"}
        />

        <div className="grid grid-cols-3 gap-1 border border-[#E6D8C5] bg-[#FBF5EC] p-1 text-xs font-medium">
          {(["login", "register", "forgot"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`min-h-[38px] capitalize ${
                mode === m ? "bg-[#1B2F6B] text-[#FBF5EC]" : "text-[#3A2A22]"
              }`}
            >
              {m === "forgot" ? "Forgot" : m}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === "register" ? (
            <>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
              <input value={salonName} onChange={(e) => setSalonName(e.target.value)} placeholder="Salon / Studio Name" className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
            </>
          ) : null}
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
          {mode !== "forgot" ? (
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (any value in demo)" className="h-11 w-full border border-[#E6D8C5] bg-[#FBF5EC] px-3 text-sm" />
          ) : null}
          <button type="submit" className="min-h-[44px] w-full bg-[#1B2F6B] text-xs font-semibold uppercase tracking-widest text-[#FBF5EC]">
            {mode === "login" ? "Sign In" : mode === "register" ? "Create Account" : "Send Simulated Reset"}
          </button>
        </form>
      </div>
    </section>
  );
}
