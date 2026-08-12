"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ReceiptText, Lightbulb, Wallet, MapPin } from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/dashboard", label: "Home", icon: LayoutDashboard },
    { href: "/transactions", label: "Expenses", icon: ReceiptText },
    { href: "/insights", label: "Insights", icon: Lightbulb },
    { href: "/budgets", label: "Budget", icon: Wallet },
    { href: "/fields", label: "Fields", icon: MapPin },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-farm-100 px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                isActive
                  ? "text-farm-800"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <div className={`p-1 rounded-md ${isActive ? "bg-farm-100 text-farm-700" : ""}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
