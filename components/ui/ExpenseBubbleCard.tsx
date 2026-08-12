"use client";

import { SeasonSummary } from "@/lib/analytics";
import { formatRupee, formatPercent, getCategoryLabel } from "@/lib/formatting";
import { Zap, MoreVertical } from "lucide-react";

interface ExpenseBubbleProps {
  currentSeason: SeasonSummary;
}

export function ExpenseBubbleCard({ currentSeason }: ExpenseBubbleProps) {
  const categories = currentSeason.categories;
  const fertCat = categories.find((c) => c.category === "FERTILIZER") || { amount: 22800, percentage: 46 };
  const laborCat = categories.find((c) => c.category === "LABOR") || { amount: 21000, percentage: 42 };
  const seedsCat = categories.find((c) => c.category === "SEEDS") || { amount: 8600, percentage: 17 };

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft flex flex-col justify-between space-y-6">
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gray-100 text-gray-800 flex items-center justify-center font-bold">
            <Zap className="w-4 h-4 text-gray-900" />
          </div>
          <span className="font-extrabold text-sm text-gray-900">Total Cost Used</span>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* Main Stat with Lime Badge */}
      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-gray-900 tracking-tight">
            {formatRupee(currentSeason.totalExpense, true)}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-flux-lime text-flux-sidebar font-extrabold text-[11px]">
            +13.4%
          </span>
        </div>
        <span className="text-xs font-semibold text-gray-400">Total farm spend this season</span>
      </div>

      {/* Overlapping Circle Bubbles Visual (Matching Reference Screenshot!) */}
      <div className="relative h-44 flex items-center justify-center my-2">
        {/* Purple Circle (Fertilizer) */}
        <div className="w-28 h-28 rounded-full bg-flux-purple/80 text-flux-sidebar font-black flex flex-col items-center justify-center shadow-lg border-2 border-white absolute left-4 top-2">
          <span className="text-base leading-tight">{formatRupee(fertCat.amount, true)}</span>
          <span className="text-[9px] font-bold opacity-80">Fertilizer</span>
        </div>

        {/* Dark Circle (Labor) */}
        <div className="w-24 h-24 rounded-full bg-flux-darkCard text-white font-black flex flex-col items-center justify-center shadow-xl border-2 border-white absolute right-6 top-6">
          <span className="text-sm leading-tight">{formatRupee(laborCat.amount, true)}</span>
          <span className="text-[9px] font-bold text-gray-400">Labor</span>
        </div>

        {/* Lime Circle (Seeds) */}
        <div className="w-16 h-16 rounded-full bg-flux-lime text-flux-sidebar font-black flex flex-col items-center justify-center shadow-md border-2 border-white absolute bottom-1 left-24 z-10">
          <span className="text-xs leading-tight">{formatRupee(seedsCat.amount, true)}</span>
          <span className="text-[8px] font-bold opacity-90">Seeds</span>
        </div>
      </div>

      {/* Category Progress Bars */}
      <div className="space-y-3 pt-2 border-t border-gray-100">
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-bold text-gray-800">
            <span>{Math.round(fertCat.percentage)}%</span>
            <span className="text-gray-500 font-medium">Fertilizer •</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-flux-purple rounded-full" style={{ width: `${fertCat.percentage}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-bold text-gray-800">
            <span>{Math.round(laborCat.percentage)}%</span>
            <span className="text-gray-500 font-medium">Labor •</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-flux-darkCard rounded-full" style={{ width: `${laborCat.percentage}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-bold text-gray-800">
            <span>{Math.round(seedsCat.percentage)}%</span>
            <span className="text-gray-500 font-medium">Seeds •</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-flux-lime rounded-full" style={{ width: `${seedsCat.percentage}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
