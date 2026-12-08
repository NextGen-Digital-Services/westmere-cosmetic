"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { useAdmin } from "@/lib/store/AdminProvider";
import { AdminRole } from "@/lib/types";

export function AdminLoginView() {
  const { loginAdmin } = useAdmin();
  const [email, setEmail] = useState("admin@brand-placeholder.in");
  const [password, setPassword] = useState("Admin@2026");
  const [role, setRole] = useState<AdminRole>("Owner");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter demo credentials to continue.");
      return;
    }
    loginAdmin({
      email: email.trim(),
      name: `${role} (Demo)`,
      role,
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F1A3D] px-4 py-12 text-[#FBF5EC]">
      <div className="w-full max-w-md space-y-6 border border-[#263B7A] bg-[#142456] p-7 sm:p-9">
        <div className="flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center bg-[#D9962B] text-[#1B2F6B]">
            <Lock className="h-5 w-5" />
          </div>
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#F4DDA8] hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Storefront
          </Link>
        </div>

        <div>
          <p className="micro-label text-[#F4DDA8]">Salon Admin Portal</p>
          <h1 className="mt-1 font-display text-3xl font-medium">Sign In to Console</h1>
          <p className="mt-2 text-xs text-[#B5C4EC]">
            Demo credentials pre-filled: <strong>admin@brand-placeholder.in</strong> / <strong>Admin@2026</strong>
          </p>
        </div>

        {error ? <p className="bg-[#C9707F] px-3 py-2 text-xs text-[#FBF5EC]">{error}</p> : null}

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs text-[#F3E6D3]">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full border border-[#2B4287] bg-[#0F1A3D] px-3 text-sm text-[#FBF5EC]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#F3E6D3]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 w-full border border-[#2B4287] bg-[#0F1A3D] px-3 text-sm text-[#FBF5EC]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#F3E6D3]">Preview Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="h-11 w-full border border-[#2B4287] bg-[#0F1A3D] px-3 text-sm text-[#FBF5EC]"
            >
              <option value="Owner">Owner (Full Access)</option>
              <option value="Operations">Operations</option>
              <option value="Catalog Editor">Catalog Editor</option>
              <option value="Support">Support</option>
            </select>
          </div>
          <button
            type="submit"
            className="min-h-[46px] w-full bg-[#D9962B] text-xs font-semibold uppercase tracking-widest text-[#1B2F6B] hover:bg-[#F4DDA8]"
          >
            Enter Admin Panel
          </button>
        </form>
      </div>
    </div>
  );
}
