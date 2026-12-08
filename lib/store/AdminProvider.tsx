"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/api/storage";
import { AdminRole } from "@/lib/types";

export interface AdminSession {
  email: string;
  name: string;
  role: AdminRole;
}

interface AdminContextValue {
  hydrated: boolean;
  session: AdminSession | null;
  darkMode: boolean;
  toggleDarkMode: () => void;
  loginAdmin: (session: AdminSession) => void;
  logoutAdmin: () => void;
  switchRolePreview: (role: AdminRole) => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [session, setSession] = useState<AdminSession | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setSession(readStorage<AdminSession | null>(STORAGE_KEYS.ADMIN_AUTH, null));
    setDarkMode(readStorage<boolean>(STORAGE_KEYS.ADMIN_THEME, false));
    setHydrated(true);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      writeStorage(STORAGE_KEYS.ADMIN_THEME, next);
      return next;
    });
  }, []);

  const loginAdmin = useCallback((next: AdminSession) => {
    setSession(next);
    writeStorage(STORAGE_KEYS.ADMIN_AUTH, next);
  }, []);

  const logoutAdmin = useCallback(() => {
    setSession(null);
    writeStorage(STORAGE_KEYS.ADMIN_AUTH, null);
  }, []);

  const switchRolePreview = useCallback((role: AdminRole) => {
    setSession((prev) => {
      if (!prev) return prev;
      const next = { ...prev, role };
      writeStorage(STORAGE_KEYS.ADMIN_AUTH, next);
      return next;
    });
  }, []);

  return (
    <AdminContext.Provider
      value={{
        hydrated,
        session,
        darkMode,
        toggleDarkMode,
        loginAdmin,
        logoutAdmin,
        switchRolePreview,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside AdminProvider");
  return ctx;
}
