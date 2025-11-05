// src/app/auth/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import Header from "@/components/Header";

export default function AuthPage() {
  const router = useRouter();
  const params = useSearchParams();
  const initialMode = (params?.get("mode") as "login" | "signup" | null) ?? "login";
  const [mode, setMode] = useState<"login" | "signup">(initialMode || "login");

  // if user is already logged in, redirect to dashboard, reverse-protection
  useEffect(() => {
    // Auth check happens inside AuthForm as well; this is UI-level fallback.
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />
      <main className="flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-5xl bg-white dark:bg-gray-900 rounded-2xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-2">
          {/* Left Promo */}
          <div className="hidden md:flex flex-col p-8 gap-6 bg-[var(--surface)]">
            <div>
              <h2 className="text-3xl font-bold text-[var(--text-primary)]">SmartInvoice</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Simple, fast invoicing and quotes for small businesses — restaurants, salons, freelancers & more.
              </p>
            </div>

            <ul className="mt-4 space-y-3 text-sm text-[var(--text-primary)]">
              <li>• Create invoices & quotes</li>
              <li>• Track payments & expenses</li>
              <li>• Export PDF & email clients</li>
            </ul>

            <div className="mt-auto text-xs text-[var(--text-secondary)]">
              Trusted by small businesses worldwide.
            </div>
          </div>

          {/* Right: Auth area */}
          <div className="p-6">
            {/* Tabs */}
            <div className="mb-4 flex items-center gap-2 rounded-full bg-[var(--surface)] p-1 w-full">
              <button
                onClick={() => setMode("login")}
                className={`flex-1 py-2 rounded-full text-sm font-medium ${mode === "login" ? "bg-[var(--accent)] text-white" : "text-[var(--text-primary)]"}`}
              >
                Login
              </button>
              <button
                onClick={() => setMode("signup")}
                className={`flex-1 py-2 rounded-full text-sm font-medium ${mode === "signup" ? "bg-[var(--accent)] text-white" : "text-[var(--text-primary)]"}`}
              >
                Sign up
              </button>
            </div>

            {/* Form */}
            <AuthForm mode={mode} onSuccess={() => router.push("/dashboard")} />
          </div>
        </div>
      </main>
    </div>
  );
}
