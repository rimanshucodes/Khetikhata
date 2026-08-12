"use client";

import { WhatChangedSummary } from "@/lib/analytics";
import { formatPercent, formatRupee, getCategoryLabel } from "@/lib/formatting";
import { ArrowUpRight, ArrowDownRight, Compass, Sparkles } from "lucide-react";

interface WhatChangedProps {
  summary: WhatChangedSummary;
}

export function WhatChangedSection({ summary }: WhatChangedProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-farm-100 shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-earth-100 text-earth-800 flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-extrabold text-gray-900 text-base">What Changed This Season?</h3>
            <p className="text-xs text-gray-500 font-medium">
              Comparing {summary.currentSeasonLabel} vs {summary.previousSeasonLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        <div className="bg-earth-50/70 p-3 rounded-xl border border-earth-200/50">
          <span className="text-[11px] font-semibold text-gray-500">Total Spend</span>
          <p className="text-base font-extrabold text-gray-900 mt-0.5">
            {formatPercent(summary.totalSpendChangePct)}
          </p>
        </div>

        <div className="bg-earth-50/70 p-3 rounded-xl border border-earth-200/50">
          <span className="text-[11px] font-semibold text-gray-500">Farm Area</span>
          <p className="text-base font-extrabold text-gray-900 mt-0.5">
            {formatPercent(summary.areaChangePct)}
          </p>
        </div>

        <div className="bg-earth-50/70 p-3 rounded-xl border border-earth-200/50">
          <span className="text-[11px] font-semibold text-gray-500">Cost / Acre</span>
          <p className="text-base font-extrabold text-gray-900 mt-0.5">
            {formatPercent(summary.costPerAcreChangePct)}
          </p>
        </div>

        <div className="bg-dangerRed-50/50 p-3 rounded-xl border border-dangerRed-100 col-span-1 sm:col-span-1">
          <span className="text-[11px] font-semibold text-dangerRed-700">Largest Increase</span>
          <p className="text-sm font-bold text-gray-900 mt-0.5 truncate">
            {summary.largestIncreaseCategory
              ? getCategoryLabel(summary.largestIncreaseCategory.category)
              : "Fertilizer"}
          </p>
        </div>

        <div className="bg-farm-50/50 p-3 rounded-xl border border-farm-100 col-span-2 sm:col-span-1">
          <span className="text-[11px] font-semibold text-farm-800">Largest Decrease</span>
          <p className="text-sm font-bold text-gray-900 mt-0.5 truncate">
            {summary.largestDecreaseCategory
              ? getCategoryLabel(summary.largestDecreaseCategory.category)
              : "Equipment"}
          </p>
        </div>
      </div>

      {/* Dynamic Explanation Box */}
      <div className="bg-gradient-to-r from-farm-50 via-earth-50 to-white p-4 rounded-xl border border-farm-200/80 flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-farm-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-farm-900 mb-0.5">Seasonal Insight Summary</h4>
          <p className="text-xs font-semibold text-gray-800 leading-relaxed">
            {summary.generatedExplanation}
          </p>
        </div>
      </div>
    </div>
  );
}
