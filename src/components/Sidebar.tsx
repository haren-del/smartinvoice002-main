"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const cached = localStorage.getItem("profile");
    if (cached) setProfile(JSON.parse(cached));

    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user?.id) return;
      const { data } = await supabase
        .from("profiles")
        .select("business_name,email,logo_url,plan")
        .eq("id", user.id)
        .single();

      if (data) {
        setProfile(data);
        localStorage.setItem("profile", JSON.stringify(data));
      }
    })();
  }, []);

  const logout = async () => {
    router.replace("/");
    await supabase.auth.signOut();
    localStorage.removeItem("profile");
  };

  return (
    <aside className="w-64 bg-[var(--card)] border-r border-[var(--muted)] h-screen flex flex-col justify-between dark:bg-[var(--card)] dark:border-gray-700">
      <div>
        <div className="text-center mb-4">
          {profile?.logo_url ? (
            <img
              src={profile.logo_url}
              alt="logo"
              className="h-16 w-16 rounded-full mx-auto object-cover"
            />
          ) : (
            <div className="h-16 w-16 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto" />
          )}
          <p className="font-semibold mt-2">{profile?.business_name || "Your Business"}</p>
          <p className="text-xs text-[var(--muted)]">{profile?.email}</p>
          {profile?.plan !== "pro" && (
            <Link href="/pricing" className="block mt-2 text-sm text-[var(--accent)]">
              Go Pro
            </Link>
          )}
        </div>

        <nav className="space-y-1">
          {[
            ["Overview", "/dashboard"],
            ["Clients", "/dashboard/clients"],
            ["Quotations", "/dashboard/quotations"],
            ["Invoices", "/dashboard/invoices"],
            ["Payments", "/dashboard/payments"],
            ["Expenses", "/dashboard/expenses"],
            ["Reports", "/dashboard/reports"],
            ["Settings", "/dashboard/settings"],
          ].map(([label, path]) => (
            <Link
              key={path}
              href={path}
              className="block px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div>
        <button
          onClick={logout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded mt-4"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
