import "./globals.css";
import { Inter } from "next/font/google";
import { SupabaseProvider } from "@/components/SupabaseProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import Link from "next/link";
import { ModeToggle } from "@/components/ModeToggle"; // dark/light button

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "SmartInvoice",
  description: "Modern invoicing made simple",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background text-foreground`}>
        <ThemeProvider>
          <SupabaseProvider>
            {/* Top site header (for home, features, etc.) */}
            <header className="flex justify-between items-center p-4 border-b bg-background">
              <Link href="/" className="font-bold text-xl text-yellow-600">
                SmartInvoice
              </Link>
              <nav className="flex gap-4 items-center text-sm font-medium">
                <Link href="/">Home</Link>
                <Link href="/features">Features</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/blog">Blog</Link>
                <Link
                  href="/auth/login"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                >
                  Login
                </Link>
                <ModeToggle />
              </nav>
            </header>

            {/* Main content */}
            <main className="p-6">{children}</main>
          </SupabaseProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
