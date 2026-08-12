"use client";

import { useState } from "react";
import { AlertTriangle, TrendingUp, AlertCircle, ArrowRight, ShieldAlert, X } from "lucide-react";
import { formatRupee, formatPercent } from "@/lib/formatting";
import { AnomalyResult } from "@/lib/anomalies";

interface AlertCardsSectionProps {
  costPerAcreChangePct: number;
  fertilizerCostPerAcre: number;
  budgetRisk?: { category: string; forecastAmount: number; budgetAmount: number; gap: number };
  anomalies: AnomalyResult[];
}

export function AlertCardsSection({
  costPerAcreChangePct,
  fertilizerCostPerAcre,
  budgetRisk,
  anomalies,
}: AlertCardsSectionProps) {
  const [selectedAlert, setSelectedAlert] = useState<{ title: string; detail: string; action: string } | null>(null);

  const alerts = [];

  // Alert 1: Cost per acre rising
  if (costPerAcreChangePct > 5) {
    alerts.push({
      id: "alert-cost-rising",
      type: "DANGER",
      title: "Fertilizer cost is rising",
      stat: `${formatRupee(fertilizerCostPerAcre)} / acre`,
      badge: `${formatPercent(costPerAcreChangePct)} vs previous season`,
      subtitle: "Review application rates before next Kharif",
      detail: `Your fertilizer expenditure per acre reached ${formatRupee(fertilizerCostPerAcre)} this season, representing a ${formatPercent(costPerAcreChangePct, false)} increase over last season while land area remained unchanged (2.1 acres).`,
      action: "Conduct soil testing to determine exact nitrogen/phosphate requirements before buying bulk fertilizer bags for next season.",
    });
  }

  // Alert 2: Budget Risk Detected
  if (budgetRisk && budgetRisk.gap > 0) {
    alerts.push({
      id: "alert-budget-risk",
      type: "WARNING",
      title: `${budgetRisk.category} budget risk detected`,
      stat: `Gap: ${formatRupee(budgetRisk.gap)} over budget`,
      badge: `Forecast: ${formatRupee(budgetRisk.forecastAmount)}`,
      subtitle: `Target budget is ${formatRupee(budgetRisk.budgetAmount)}`,
      detail: `Linear forecasting predicts your ${budgetRisk.category.toLowerCase()} spending for next season will reach ${formatRupee(budgetRisk.forecastAmount)}, exceeding your allocated budget of ${formatRupee(budgetRisk.budgetAmount)} by ${formatRupee(budgetRisk.gap)}.`,
      action: "Reallocate budget surplus from low-spending categories or look into collective farmer purchase schemes.",
    });
  }

  // Alert 3: Unusual Transaction
  if (anomalies.length > 0) {
    const topAnomaly = anomalies[0];
    alerts.push({
      id: "alert-anomaly",
      type: "ANOMALY",
      title: `Unusual ${topAnomaly.categoryLabel.toLowerCase()} expense`,
      stat: formatRupee(topAnomaly.amount),
      badge: `${topAnomaly.score}% anomaly score`,
      subtitle: topAnomaly.reasons[0] || "Significantly above historical median",
      detail: topAnomaly.explanation,
      action: "Verify input store receipt or confirm if this was a combined seasonal bulk purchase with neighbor farmers.",
    });
  }

  if (alerts.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-dangerRed-700 flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4 text-dangerRed-600" />
          {alerts.length} Things Need Your Attention
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            onClick={() => setSelectedAlert({ title: alert.title, detail: alert.detail, action: alert.action })}
            className="bg-white rounded-xl p-4 border border-dangerRed-100 hover:border-dangerRed-300 shadow-card hover:shadow-soft transition-all cursor-pointer group relative overflow-hidden"
          >
            <div className="w-1 h-full bg-dangerRed-500 absolute left-0 top-0" />
            <div className="pl-2">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-dangerRed-700 flex items-center gap-1">
                  🔴 {alert.title}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-dangerRed-600 transition-colors" />
              </div>
              <div className="text-lg font-extrabold text-gray-900 tracking-tight">{alert.stat}</div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-dangerRed-50 text-dangerRed-700">
                  {alert.badge}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-2 font-medium">{alert.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Explanation Drawer/Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative border border-farm-100">
            <button
              onClick={() => setSelectedAlert(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4 text-dangerRed-700">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="font-bold text-lg text-gray-900">{selectedAlert.title}</h3>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200 text-xs font-medium text-gray-800 leading-relaxed whitespace-pre-line">
              <h4 className="font-bold text-gray-900 mb-1">What this means:</h4>
              {selectedAlert.detail}
            </div>

            <div className="bg-farm-50 rounded-xl p-4 mb-5 border border-farm-200">
              <h4 className="text-xs font-bold text-farm-800 uppercase tracking-wider mb-1">Suggested Action:</h4>
              <p className="text-xs font-semibold text-farm-900">{selectedAlert.action}</p>
            </div>

            <button
              onClick={() => setSelectedAlert(null)}
              className="w-full py-2.5 bg-farm-600 hover:bg-farm-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Close Explanation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
