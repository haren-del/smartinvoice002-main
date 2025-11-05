"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu } from "lucide-react";
import { useTheme } from "next-themes";

export default function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { name: "Overview", href: "/dashboard" },
    { name: "Clients", href: "/dashboard/clients" },
    { name: "Quotations", href: "/dashboard/quotations" },
    { name: "Invoices", href: "/dashboard/invoices" },
    { name: "Payments", href: "/dashboard/payments" },
    { name: "Expenses", href: "/dashboard/expenses" },
    { name: "Reports", href: "/dashboard/reports" },
    { name: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      {/* Left section: logo + menu toggle (for mobile) */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-bold text-lg text-[var(--accent)]">
          SmartInvoice
        </span>
      </div>

      {/* Center section: navigation links */}
      <nav className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-medium transition-colors ${
              pathname === link.href
                ? "text-[var(--accent)]"
                : "text-gray-600 dark:text-gray-300 hover:text-[var(--accent)]"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Right section: theme toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
          className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-14 left-0 w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 md:hidden shadow-lg">
          <nav className="flex flex-col items-start p-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full px-2 py-1 rounded ${
                  pathname === link.href
                    ? "bg-[var(--accent)] text-white"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
