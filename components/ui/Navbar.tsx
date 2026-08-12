"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout, RefreshCw, Plus, LogOut, LayoutDashboard, ReceiptText, Lightbulb, Wallet, MapPin } from "lucide-react";

interface NavbarProps {
  userName?: string;
  onOpenQuickAdd?: () => void;
  onOpenResetDemo?: () => void;
}

export function Navbar({ userName = "Ramesh Kumar", onOpenQuickAdd, onOpenResetDemo }: NavbarProps) {
  const pathname = usePathname();

  const navLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/transactions", label: "Transactions", icon: ReceiptText },
    { href: "/insights", label: "Insights", icon: Lightbulb },
    { href: "/budgets", label: "Budgets", icon: Wallet },
    { href: "/fields", label: "Fields", icon: MapPin },
  ];

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-farm-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-farm-600 flex items-center justify-center text-white shadow-md group-hover:bg-farm-700 transition-colors">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xl text-farm-900 tracking-tight">KhetKhata</span>
              </div>
              <p className="text-xs text-farm-600 hidden sm:block font-medium">Your Farm's Financial Co-Pilot</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-farm-100 text-farm-900 shadow-xs"
                      : "text-gray-600 hover:text-farm-900 hover:bg-farm-50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-farm-700" : "text-gray-400"}`} />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            {onOpenResetDemo && (
              <button
                onClick={onOpenResetDemo}
                title="Reset Farm Data"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-earth-800 bg-earth-100 hover:bg-earth-200 border border-earth-200 rounded-lg transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset Farm Data
              </button>
            )}

            {onOpenQuickAdd && (
              <button
                onClick={onOpenQuickAdd}
                className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-white bg-farm-600 hover:bg-farm-700 rounded-lg shadow-sm transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Expense</span>
                <span className="sm:hidden">Add</span>
              </button>
            )}

            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 text-gray-500 hover:text-dangerRed-600 hover:bg-dangerRed-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
