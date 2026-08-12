"use client";

import { formatRupee, formatPercent, getCategoryLabel } from "@/lib/formatting";
import { BarChart3 } from "lucide-react";

interface CategoryBreakdownProps {
  categories: {
    category: string;
    amount: number;
    costPerAcre: number;
    percentage: number;
  }[];
}

export function CategoryBreakdownChart({ categories }: CategoryBreakdownProps) {
  const getCategoryColor = (index: number) => {
    const colors = ["bg-farm-600", "bg-earth-600", "bg-amber-500", "bg-emerald-600", "bg-cyan-600"];
    return colors[index % colors.length];
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-farm-100 shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-farm-100 text-farm-700 flex items-center justify-center">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-extrabold text-gray-900 text-base">Category Spending Distribution</h3>
            <p className="text-xs text-gray-500 font-medium">Input cost breakdown for selected season</p>
          </div>
        </div>
      </div>

      <div className="space-y-3.5 pt-1">
        {categories.map((cat, idx) => (
          <div key={cat.category} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-gray-800">
              <span className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${getCategoryColor(idx)}`} />
                {getCategoryLabel(cat.category)}
              </span>
              <span className="font-extrabold text-gray-900">
                {formatRupee(cat.amount)}{" "}
                <span className="text-[11px] text-gray-500 font-normal">({formatPercent(cat.percentage, false)})</span>
              </span>
            </div>
            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${getCategoryColor(idx)} rounded-full transition-all duration-700`}
                style={{ width: `${Math.max(4, cat.percentage)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
