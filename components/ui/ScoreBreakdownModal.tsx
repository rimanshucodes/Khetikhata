"use client";

import { FinancialHealthBreakdown } from "@/lib/financialHealth";
import { X, ShieldAlert, CheckCircle2, AlertTriangle } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  health: FinancialHealthBreakdown;
}

export function ScoreBreakdownModal({ isOpen, onClose, health }: ModalProps) {
  if (!isOpen) return null;

  const metrics = [
    { label: "Budget Adherence", score: health.subScores.budgetAdherence, weight: "25%" },
    { label: "Cost Efficiency", score: health.subScores.costEfficiency, weight: "25%" },
    { label: "Anomaly Control", score: health.subScores.anomalyControl, weight: "20%" },
    { label: "Spending Stability", score: health.subScores.spendingStability, weight: "15%" },
    { label: "Category Balance", score: health.subScores.categoryBalance, weight: "15%" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative border border-farm-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-farm-100 text-farm-700 flex items-center justify-center font-bold text-sm">
            {health.score}
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Financial Health Breakdown</h3>
            <p className="text-xs text-gray-500">Weighted calculation across 5 key farm indicators</p>
          </div>
        </div>

        {/* Primary Driver Alert Box */}
        <div className="bg-amberRisk-50 border border-amberRisk-100 rounded-xl p-3.5 mb-5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amberRisk-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-amberRisk-700 uppercase tracking-wider mb-0.5">Primary Score Driver</h4>
            <p className="text-xs font-semibold text-gray-800 leading-relaxed">{health.explanation}</p>
          </div>
        </div>

        {/* Sub-metric progress bars */}
        <div className="space-y-3 mb-6">
          {metrics.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
                <span>{m.label} <span className="text-[10px] text-gray-400">({m.weight})</span></span>
                <span className={m.score >= 80 ? "text-farm-700 font-bold" : m.score >= 65 ? "text-amber-600 font-bold" : "text-dangerRed-600 font-bold"}>
                  {m.score} / 100
                </span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    m.score >= 80 ? "bg-farm-600" : m.score >= 65 ? "bg-amber-500" : "bg-dangerRed-500"
                  }`}
                  style={{ width: `${m.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-farm-600 hover:bg-farm-700 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
