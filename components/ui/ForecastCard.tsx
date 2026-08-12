"use client";

import { useState } from "react";
import { CategoryForecast } from "@/lib/forecasting";
import { formatRupee, getCategoryLabel } from "@/lib/formatting";
import { TrendingUp, HelpCircle, X, ShieldAlert, CheckCircle2 } from "lucide-react";

interface ForecastCardProps {
  forecast: CategoryForecast;
}

export function ForecastCard({ forecast }: ForecastCardProps) {
  const [showExplanation, setShowExplanation] = useState(false);

  const getStrengthBadge = (strength: string) => {
    if (strength === "Strong") return "bg-farm-100 text-farm-800 border-farm-200";
    if (strength === "Moderate") return "bg-amber-100 text-amber-800 border-amber-200";
    return "bg-gray-100 text-gray-700 border-gray-200";
  };

  return (
    <>
      <div className="bg-white rounded-2xl p-5 border border-farm-100 shadow-soft flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-farm-700">Predictive Intelligence</span>
            <h3 className="text-base font-extrabold text-gray-900 tracking-tight">
              Next {forecast.seasonType} Forecast ({forecast.crop})
            </h3>
          </div>
          <button
            onClick={() => setShowExplanation(true)}
            className="text-gray-400 hover:text-farm-700 transition-colors"
            title="Why this estimate?"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>

        <div>
          <p className="text-xs text-gray-500 font-medium">Expected {getCategoryLabel(forecast.category)} Spend</p>
          <div className="text-2xl sm:text-3xl font-extrabold text-farm-900 tracking-tight mt-0.5">
            {formatRupee(forecast.predictedSpend)}
          </div>
          <div className="text-xs font-semibold text-gray-600 mt-1">
            Likely planning range:{" "}
            <span className="text-gray-900 font-bold">
              {formatRupee(forecast.planningRangeLower, true)} – {formatRupee(forecast.planningRangeUpper, true)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-center text-xs">
          <div className="bg-gray-50 p-2 rounded-lg">
            <span className="text-[10px] text-gray-400 block font-semibold">History</span>
            <span className="font-bold text-gray-800">{forecast.historicalObservationsCount} seasons</span>
          </div>

          <div className="bg-gray-50 p-2 rounded-lg">
            <span className="text-[10px] text-gray-400 block font-semibold">Trend</span>
            <span className="font-bold text-farm-700 flex items-center justify-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              {forecast.trendDirection}
            </span>
          </div>

          <div className="bg-gray-50 p-2 rounded-lg">
            <span className="text-[10px] text-gray-400 block font-semibold">Support</span>
            <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded border ${getStrengthBadge(forecast.trendStrength)}`}>
              {forecast.dataSupport}
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowExplanation(true)}
          className="text-xs font-semibold text-farm-700 hover:text-farm-900 underline text-left transition-colors"
        >
          Why this estimate? →
        </button>
      </div>

      {/* Forecast Explanation Modal */}
      {showExplanation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative border border-farm-100">
            <button
              onClick={() => setShowExplanation(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bold text-lg text-gray-900 mb-1">Forecast Methodology & Data</h3>
            <p className="text-xs text-gray-500 mb-4">
              How FarmLedger calculated the {getCategoryLabel(forecast.category)} forecast for {forecast.crop} ({forecast.seasonType} {forecast.targetYear})
            </p>

            <div className="bg-farm-50 rounded-xl p-4 mb-4 border border-farm-200 text-xs font-medium text-farm-900 leading-relaxed">
              {forecast.explanation}
            </div>

            <div className="space-y-2 mb-5">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Historical Kharif Inputs:</h4>
              {forecast.historicalPoints.map((pt) => (
                <div key={pt.year} className="flex items-center justify-between text-xs p-2 bg-gray-50 rounded-lg">
                  <span className="font-bold text-gray-800">{pt.year} Season</span>
                  <span className="font-bold text-farm-900">{formatRupee(pt.amount)} ({formatRupee(pt.costPerAcre)}/acre)</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowExplanation(false)}
              className="w-full py-2.5 bg-farm-600 hover:bg-farm-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Close Explanation
            </button>
          </div>
        </div>
      )}
    </>
  );
}
