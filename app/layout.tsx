import type { Metadata } from "next";
import "./globals.css";
import { ToasterProvider } from "@/components/Toaster";
import SearchBar from "@/components/layouts/SearchBar";

export const metadata: Metadata = {
  title: "Okimart Store",
  description: "Fast essentials",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-100 text-slate-900">
        {/* Outer centered card container (no overflow here -> sticky works) */}
        <div className="relative mx-auto w-full max-w-[420px] border border-neutral-200 bg-white shadow-sm">
          <ToasterProvider>
            {/* Sticky header inside card */}
            <SearchBar />

            {children}

          </ToasterProvider>
        </div>
      </body>
    </html>
  );
}
