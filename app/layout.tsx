"use client";

import "./globals.css";
import { ProductProvider } from "../context/ProductContext";
import ReactQueryProvider from "../lib/queryClient";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 font-sans antialiased">
        {/* Header */}
        <header className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tight hover:text-blue-300 transition">
              Admin Dashboard
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-400">Welcome, Admin</span>
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Main Layout */}
        <div className="flex min-h-[calc(100vh-64px)]">
          {/* Sidebar */}
          <aside className="w-64 bg-white border-r border-gray-200 hidden md:block">
            <div className="p-6">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Menu
              </p>
              <nav className="space-y-1">
                <Link
                  href="/"
                  className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-md group transition-colors ${
                    isActive("/")
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  <span className="mr-3">🏠</span>
                  Dashboard
                </Link>
                <Link
                  href="/products"
                  className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-md group transition-colors ${
                    isActive("/products")
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  <span className="mr-3">📦</span>
                  Products
                </Link>
                <Link
                  href="/orders"
                  className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-md group transition-colors ${
                    isActive("/orders")
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  <span className="mr-3">🛒</span>
                  Orders
                </Link>
                <Link
                  href="/analytics"
                  className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-md group transition-colors ${
                    isActive("/analytics")
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  <span className="mr-3">📊</span>
                  Analytics
                </Link>
              </nav>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 overflow-auto bg-gray-50">
            <ReactQueryProvider>
              <ProductProvider>
                <div className="max-w-7xl mx-auto p-8">{children}</div>
              </ProductProvider>
            </ReactQueryProvider>
          </main>
        </div>
      </body>
    </html>
  );
}
