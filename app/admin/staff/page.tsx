"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { adminApi } from "@/lib/api/adminApi";
import { useAdmin } from "@/lib/store/AdminProvider";
import { useStore } from "@/lib/store/StoreProvider";
import { AdminRole, StaffMember } from "@/lib/types";
import { getAdminPalette } from "@/components/admin/AdminThemeTokens";

const PERMISSIONS: { module: string; roles: AdminRole[] }[] = [
  { module: "Products & Categories", roles: ["Owner", "Catalog Editor", "Operations"] },
  { module: "Orders & Fulfilment", roles: ["Owner", "Operations", "Support"] },
  { module: "Reports & Payments", roles: ["Owner"] },
  { module: "Staff & Settings", roles: ["Owner"] },
];

export default function AdminStaffPage() {
  const { darkMode, session } = useAdmin();
  const { toast } = useStore();
  const pal = getAdminPalette(darkMode);
  const [staff, setStaff] = useState<StaffMember[]>(() => adminApi.getStaff());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminRole>("Operations");

  const persist = (next: StaffMember[]) => {
    setStaff(next);
    adminApi.saveStaff(next, session?.name);
  };

  const addStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    persist([
      ...staff,
      { id: `staff-${Date.now()}`, name: name.trim(), email: email.trim(), role, active: true, lastActive: new Date().toISOString() },
    ]);
    setName("");
    setEmail("");
    toast("Staff Added", name, "success");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="micro-label text-[#C9707F]">Access Control</p>
        <h1 className={`font-display text-3xl font-medium ${pal.heading}`}>Staff & Roles</h1>
      </div>

      <form onSubmit={addStaff} className={`grid grid-cols-1 gap-3 border p-4 md:grid-cols-4 ${pal.card}`}>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Staff Name" className={`h-10 border px-3 text-xs ${pal.input}`} />
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={`h-10 border px-3 text-xs ${pal.input}`} />
        <select value={role} onChange={(e) => setRole(e.target.value as AdminRole)} className={`h-10 border px-3 text-xs ${pal.input}`}>
          <option value="Owner">Owner</option>
          <option value="Operations">Operations</option>
          <option value="Catalog Editor">Catalog Editor</option>
          <option value="Support">Support</option>
        </select>
        <button type="submit" className="inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-[#D9962B] text-xs font-semibold text-[#1B2F6B]">
          <Plus className="h-4 w-4" /> Add Member
        </button>
      </form>

      <div className={`divide-y border ${pal.card}`}>
        {staff.map((m) => (
          <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
            <div>
              <p className="font-semibold">{m.name} · {m.role}</p>
              <p className={pal.muted}>{m.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => persist(staff.map((x) => (x.id === m.id ? { ...x, active: !x.active } : x)))} className="bg-[#F4DDA8] px-3 py-1.5 font-semibold text-[#3A2A22]">
                {m.active ? "Active" : "Suspended"}
              </button>
              <button type="button" onClick={() => persist(staff.filter((x) => x.id !== m.id))} aria-label="Remove staff" className={`border p-2 text-[#C9707F] ${pal.border}`}>
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={`overflow-x-auto border p-4 text-xs ${pal.card}`}>
        <h2 className={`mb-3 font-display text-lg font-medium ${pal.heading}`}>Role Permission Matrix</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Capability</th>
              <th className="py-2">Owner</th>
              <th className="py-2">Operations</th>
              <th className="py-2">Catalog</th>
              <th className="py-2">Support</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6D8C5]/20">
            {PERMISSIONS.map((p) => (
              <tr key={p.module}>
                <td className="py-2 font-medium">{p.module}</td>
                {(["Owner", "Operations", "Catalog Editor", "Support"] as AdminRole[]).map((r) => (
                  <td key={r} className="py-2">{p.roles.includes(r) ? "Allowed" : "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
