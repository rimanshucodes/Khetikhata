"use client";

import { SeasonSummary } from "@/lib/analytics";
import { formatRupee, formatPercent, getCategoryLabel } from "@/lib/formatting";
import { TrendingUp, TrendingDown, Layers, MapPin } from "lucide-react";

interface CostPerAcreCardProps {
  currentSeason: SeasonSummary;
  previousSeason: SeasonSummary | null;
}

export function CostPerAcreCard({ currentSeason, previousSeason }: CostPerAcreCardProps) {
  const prevCostPerAcre = previousSeason ? previousSeason.costPerAcre : currentSeason.costPerAcre;
  const changePct = previousSeason
    ? ((currentSeason.costPerAcre - prevCostPerAcre) / prevCostPerAcre) * 100
    : 0;

  return (
    <div className="bg-white rounded-2xl p-5 border border-farm-100 shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-farm-700">Cost Efficiency Metric</span>
          <h3 className="text-lg font-extrabold text-gray-900 tracking-tight">Seasonal Cost Per Acre</h3>
        </div>
        <div className="p-2.5 rounded-xl bg-farm-50 text-farm-700">
          <MapPin className="w-5 h-5" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="bg-farm-50/50 p-3 rounded-xl border border-farm-100/80">
          <p className="text-[11px] font-semibold text-gray-500">Total Seasonal Spend</p>
          <p className="text-xl font-extrabold text-farm-900 mt-0.5">{formatRupee(currentSeason.totalExpense)}</p>
        </div>

        <div className="bg-farm-100/60 p-3 rounded-xl border border-farm-200">
          <p className="text-[11px] font-semibold text-farm-800">Cost / Acre</p>
          <p className="text-xl font-extrabold text-farm-900 mt-0.5">{formatRupee(currentSeason.costPerAcre)}</p>
        </div>

        <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80">
          <p className="text-[11px] font-semibold text-gray-500">Previous Season</p>
          <p className="text-lg font-bold text-gray-700 mt-0.5">
            {previousSeason ? `${formatRupee(prevCostPerAcre)}/ac` : "N/A"}
          </p>
        </div>

        <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80">
          <p className="text-[11px] font-semibold text-gray-500">Seasonal Change</p>
          <div className="flex items-center gap-1 mt-0.5 font-bold text-base">
            {changePct > 0 ? (
              <span className="text-dangerRed-600 flex items-center gap-0.5">
                <TrendingUp className="w-4 h-4" />
                {formatPercent(changePct)}
              </span>
            ) : changePct < 0 ? (
              <span className="text-farm-600 flex items-center gap-0.5">
                <TrendingDown className="w-4 h-4" />
                {formatPercent(changePct)}
              </span>
            ) : (
              <span className="text-gray-600">0%</span>
            )}
          </div>
        </div>
      </div>

      {/* Category Cost Per Acre list */}
      <div className="pt-2">
        <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Category Cost / Acre Breakdown</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {currentSeason.categories.map((cat) => (
            <div key={cat.category} className="p-2.5 rounded-lg bg-gray-50 border border-gray-100 flex flex-col justify-between">
              <span className="text-[11px] font-bold text-gray-600">{getCategoryLabel(cat.category)}</span>
              <div className="mt-1">
                <span className="text-sm font-extrabold text-gray-900">{formatRupee(cat.costPerAcre)}</span>
                <span className="text-[10px] text-gray-400 block font-medium">/ acre</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
