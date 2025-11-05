// src/components/AuthForm.tsx
"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

/**
 * AuthForm supports both 'login' and 'signup' modes.
 * Props:
 *  - mode: "login" | "signup"
 *  - onSuccess: callback when login/signup finished (redirect)
 */

export default function AuthForm({
  mode,
  onSuccess,
}: {
  mode: "login" | "signup";
  onSuccess?: () => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // signup extra fields
  const [businessName, setBusinessName] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // reverse protection: redirect logged in users away
  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      if (data?.session?.user) {
        onSuccess?.();
      }
    })();
    return () => { mounted = false; };
  }, [onSuccess]);

  // Login handler
  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      // success
      setMessage("Logged in — redirecting...");
      onSuccess?.();
    } catch (err: any) {
      setMessage(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // Signup handler
  const handleSignup = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { error, data } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, business_name: businessName },
          emailRedirectTo: `${window.location.origin}/auth?mode=login`,
        },
      });
      if (error) throw error;

      // If user returned immediately, create profile row
      const user = data?.user;
      if (user?.id) {
        // create profiles row
        const { error: insertErr } = await supabase.from("profiles").upsert([
          {
            id: user.id,
            email,
            business_name: businessName || null,
            full_name: fullName || null,
            phone: phone || null,
            address: address || null,
            plan: "free",
          },
        ]);
        if (insertErr) {
          console.warn("Profile upsert error:", insertErr.message);
        }
      }

      setMessage("Signup successful — check your email for a confirmation link.");
      // Do not auto-redirect; after email verify, user can login.
    } catch (err: any) {
      setMessage(err?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (mode === "login") return handleLogin(e);
    return handleSignup(e);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Signup extra fields */}
      {mode === "signup" && (
        <>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)]">Business Name</label>
            <input value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="w-full p-2 border rounded mt-1" placeholder="Your business name" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)]">Full Name</label>
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full p-2 border rounded mt-1" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)]">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-2 border rounded mt-1" placeholder="+94 77 123 4567" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)]">Address</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-2 border rounded mt-1" placeholder="Street, City, Country" />
          </div>
        </>
      )}

      {/* Common fields */}
      <div>
        <label className="block text-sm font-medium text-[var(--text-primary)]">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full p-2 border rounded mt-1" placeholder="you@business.com" required />
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--text-primary)]">Password</label>
        <div className="relative">
          <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} className="w-full p-2 border rounded mt-1 pr-16" placeholder="Choose a strong password" required minLength={6} />
          <button type="button" onClick={() => setShowPassword(s => !s)} className="absolute right-2 top-2 text-sm text-[var(--text-secondary)]">
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Login-specific links */}
      {mode === "login" && (
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-[var(--accent)]" /> Remember me
          </label>
          <a href="/auth/forgot-password" className="text-[var(--accent)] hover:underline">Forgot password?</a>
        </div>
      )}

      {/* Submit */}
      <div>
        <button type="submit" disabled={loading} className="w-full bg-[var(--accent)] text-white py-2 rounded">
          {loading ? (mode === "login" ? "Logging in..." : "Creating account...") : (mode === "login" ? "Login" : "Create account")}
        </button>
      </div>

      {/* Message */}
      {message && <div className="text-sm text-center text-[var(--text-primary)]">{message}</div>}

      {/* Small footer */}
      <div className="text-xs text-center text-[var(--text-secondary)]">
        By continuing you agree to our <a href="/terms" className="underline">Terms</a> and <a href="/privacy" className="underline">Privacy</a>.
      </div>
    </form>
  );
}
