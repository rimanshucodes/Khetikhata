"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout, LayoutDashboard, ReceiptText, Lightbulb, Wallet, MapPin, Sparkles, LogOut } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, badge: "3" },
    { href: "/transactions", label: "Transactions", icon: ReceiptText, badge: undefined },
    { href: "/insights", label: "Insights", icon: Lightbulb, badge: "1" },
    { href: "/budgets", label: "Budgets", icon: Wallet, badge: undefined },
    { href: "/fields", label: "Fields", icon: MapPin, badge: undefined },
  ];

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  return (
    <aside className="w-64 bg-flux-sidebar text-white flex flex-col justify-between p-6 shrink-0 h-screen sticky top-0 border-r border-gray-800 hidden md:flex">
      <div>
        {/* Brand Header */}
        <Link href="/dashboard" className="flex items-center gap-2.5 mb-8 group">
          <div className="w-9 h-9 rounded-xl bg-flux-lime text-flux-sidebar flex items-center justify-center font-black shadow-md group-hover:scale-105 transition-transform">
            <Sprout className="w-5 h-5 text-flux-sidebar" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight text-white">KhetKhata</span>
            <span className="block text-[10px] uppercase font-extrabold text-flux-lime tracking-widest">
              Farm Co-Pilot
            </span>
          </div>
        </Link>

        {/* Pill Navigation Links */}
        <nav className="space-y-1.5">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between px-4 py-3 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? "bg-white text-flux-sidebar shadow-md scale-[1.02]"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-flux-sidebar" : "text-gray-400"}`} />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                      isActive ? "bg-flux-lime text-flux-sidebar" : "bg-gray-800 text-gray-300"
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Promo Card & Logout */}
      <div className="space-y-4">
        <div className="bg-gradient-to-br from-flux-lime to-lime-400 rounded-3xl p-5 text-flux-sidebar relative overflow-hidden shadow-xl">
          <div className="relative z-10">
            <div className="flex items-center gap-1.5 font-extrabold text-xs mb-1 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Pro Intelligence
            </div>
            <p className="text-[11px] font-bold text-flux-sidebar/80 leading-relaxed mb-4">
              Real-time cost per acre & linear forecasting for your next crop.
            </p>
            <Link
              href="/insights"
              className="block text-center py-2.5 px-4 bg-flux-sidebar hover:bg-black text-white text-xs font-extrabold rounded-2xl shadow-md transition-colors"
            >
              Explore Insights
            </Link>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-dangerRed-500 transition-colors px-3 py-1.5 w-full"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
