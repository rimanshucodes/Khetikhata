"use client";

import { useState } from "react";
import Link from "next/link";
import { Sprout, Loader2, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("demo@khetkhata.app");
  const [password, setPassword] = useState("demo1234");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        window.location.href = "/dashboard";
      } else {
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/demo", { method: "POST" });
      if (res.ok) {
        window.location.href = "/dashboard";
      }
    } catch (err) {
      setError("Demo access failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#f8f6f0]">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-elevated border border-farm-100 space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-farm-600 flex items-center justify-center text-white mx-auto mb-3 shadow-md">
            <Sprout className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-farm-950 tracking-tight">Welcome to KhetKhata</h2>
          <p className="text-xs font-semibold text-gray-500 mt-1">Sign in to your farm intelligence co-pilot</p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-dangerRed-50 border border-dangerRed-100 text-xs font-bold text-dangerRed-700 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 font-semibold text-xs text-gray-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 font-semibold text-xs text-gray-900"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-farm-600 hover:bg-farm-700 text-white font-extrabold text-sm rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign In"}
          </button>
        </form>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="flex-shrink mx-4 text-[11px] font-bold uppercase text-gray-400">or</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <button
          onClick={handleDemoLogin}
          disabled={isLoading}
          className="w-full py-3 bg-earth-100 hover:bg-earth-200 text-earth-900 font-bold text-xs rounded-xl border border-earth-200 flex items-center justify-center gap-1.5 transition-colors"
        >
          Instant Sample Farm Access (Ramesh Kumar) →
        </button>

        <p className="text-center text-xs text-gray-500 font-medium">
          Don't have an account?{" "}
          <Link href="/signup" className="text-farm-700 font-bold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
