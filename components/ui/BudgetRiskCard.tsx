"use client";

import { formatRupee, getCategoryLabel } from "@/lib/formatting";
import { AlertCircle, CheckCircle2, Wallet } from "lucide-react";

interface BudgetRiskCardProps {
  budgetRisk?: {
    category: string;
    forecastAmount: number;
    budgetAmount: number;
    gap: number;
    status: "OVER_BUDGET" | "HEADROOM" | "UNSET";
  };
}

export function BudgetRiskCard({ budgetRisk }: BudgetRiskCardProps) {
  if (!budgetRisk || budgetRisk.status === "UNSET") {
    return (
      <div className="bg-white rounded-2xl p-5 border border-farm-100 shadow-soft flex flex-col justify-between">
        <div className="flex items-center gap-2">
          <Wallet className="w-5 h-5 text-gray-400" />
          <h3 className="font-extrabold text-gray-900 text-base">Seasonal Budget Status</h3>
        </div>
        <p className="text-xs text-gray-500 mt-2 font-medium">No target budget set for upcoming season.</p>
      </div>
    );
  }

  const isOver = budgetRisk.status === "OVER_BUDGET";

  return (
    <div className="bg-white rounded-2xl p-5 border border-farm-100 shadow-soft flex flex-col justify-between space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-farm-700">Financial Risk Control</span>
          <h3 className="text-base font-extrabold text-gray-900 tracking-tight">
            {getCategoryLabel(budgetRisk.category)} Budget Status
          </h3>
        </div>
        {isOver ? (
          <span className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-dangerRed-50 text-dangerRed-700 border border-dangerRed-200">
            <AlertCircle className="w-3.5 h-3.5" />
            🔴 Over Budget
          </span>
        ) : (
          <span className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-farm-50 text-farm-700 border border-farm-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            🟢 Headroom
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/70">
          <p className="text-[11px] font-semibold text-gray-500">Predicted Forecast</p>
          <p className="text-xl font-extrabold text-gray-900 mt-0.5">{formatRupee(budgetRisk.forecastAmount)}</p>
        </div>

        <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/70">
          <p className="text-[11px] font-semibold text-gray-500">Planned Budget</p>
          <p className="text-xl font-extrabold text-farm-900 mt-0.5">{formatRupee(budgetRisk.budgetAmount)}</p>
        </div>
      </div>

      <div className={`p-3 rounded-xl border ${isOver ? "bg-dangerRed-50/70 border-dangerRed-100 text-dangerRed-900" : "bg-farm-50/70 border-farm-100 text-farm-900"}`}>
        <div className="flex items-center justify-between text-xs font-extrabold">
          <span>{isOver ? "Potential Budget Gap:" : "Budget Headroom:"}</span>
          <span className="text-sm font-extrabold">{formatRupee(budgetRisk.gap)}</span>
        </div>
        <p className="text-[11px] mt-1 font-medium text-gray-600">
          {isOver
            ? `Your projected forecast exceeds budget by ${formatRupee(budgetRisk.gap)}. Review early order discounts.`
            : `Forecast is comfortably within your seasonal target envelope.`}
        </p>
      </div>
    </div>
  );
}
