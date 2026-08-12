"use client";

import { useState } from "react";
import Link from "next/link";
import { Sprout, ArrowRight, TrendingUp, ShieldAlert, LineChart, CheckCircle2, Mic, Sparkles } from "lucide-react";

export default function LandingPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoAccess = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/demo", { method: "POST" });
      if (res.ok) {
        window.location.href = "/dashboard";
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f6f0]">
      {/* Top Bar */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-farm-600 flex items-center justify-center text-white shadow-md">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <span className="font-extrabold text-2xl text-farm-900 tracking-tight">KhetKhata</span>
            <span className="block text-xs font-semibold text-farm-600">FarmLedger Intelligence</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-farm-900 transition-colors"
          >
            Log In
          </Link>
          <button
            onClick={handleDemoAccess}
            disabled={isLoading}
            className="px-5 py-2.5 bg-farm-600 hover:bg-farm-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5"
          >
            {isLoading ? "Loading Farm..." : "Launch Farm Co-Pilot →"}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-farm-100 border border-farm-200 text-farm-800 text-xs font-bold mb-6">
          <Sparkles className="w-4 h-4 text-farm-600" />
          Farm Financial Intelligence Platform
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-farm-950 tracking-tight max-w-4xl leading-[1.15]">
          Know your costs. Predict your next season. <span className="text-farm-600">Farm smarter.</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-700 max-w-2xl leading-relaxed font-medium">
          Turn your farm's expense history into clear financial insights, budget warnings, cost-per-acre analysis, and next-season planning estimates.
        </p>

        {/* Hero CTA Button */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={handleDemoAccess}
            disabled={isLoading}
            className="w-full sm:w-auto px-8 py-4 bg-farm-600 hover:bg-farm-700 text-white font-extrabold text-lg rounded-2xl shadow-elevated transition-all flex items-center justify-center gap-2 group"
          >
            <span>Launch Farm Co-Pilot</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full text-left">
          <div className="bg-white rounded-2xl p-6 border border-farm-100 shadow-soft">
            <div className="w-10 h-10 rounded-xl bg-farm-100 text-farm-700 flex items-center justify-center mb-4">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900 mb-1">Cost / Acre Analysis</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Normalizes input expenditures by land area so you immediately see true seasonal cost changes.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-farm-100 shadow-soft">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900 mb-1">Anomaly Detection</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Multi-signal algorithm flags unusual spikes and explains why transactions need your attention.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-farm-100 shadow-soft">
            <div className="w-10 h-10 rounded-xl bg-earth-100 text-earth-800 flex items-center justify-center mb-4">
              <LineChart className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900 mb-1">Seasonal Forecast</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Linear regression across comparable crop & season observations generates next-season planning ranges.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-farm-100 shadow-soft">
            <div className="w-10 h-10 rounded-xl bg-farm-100 text-farm-700 flex items-center justify-center mb-4">
              <Mic className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900 mb-1">Voice Input Engine</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Speak expenses in plain language. System parses amount, crop, and category with live confirmation.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-farm-100 py-6 text-center text-xs text-gray-500 font-medium">
        KhetKhata / FarmLedger • Hackathon Farm Financial Intelligence Platform
      </footer>
    </div>
  );
}
