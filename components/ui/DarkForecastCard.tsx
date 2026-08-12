"use client";

import { CategoryForecast } from "@/lib/forecasting";
import { formatRupee, getCategoryLabel } from "@/lib/formatting";
import { Moon, TrendingUp, Calendar, ChevronDown } from "lucide-react";

interface DarkForecastProps {
  forecast?: CategoryForecast;
  budgetRisk?: { category: string; forecastAmount: number; budgetAmount: number; gap: number };
}

export function DarkForecastCard({ forecast, budgetRisk }: DarkForecastProps) {
  const expectedSpend = forecast ? forecast.predictedSpend : 21500;
  const budgetAmount = budgetRisk ? budgetRisk.budgetAmount : 18000;

  const barData = [
    { month: "Jun", height: 40, active: false },
    { month: "Jul", height: 55, active: false },
    { month: "Aug", height: 48, active: false },
    { month: "Sept ↗", height: 90, active: true },
    { month: "Oct", height: 60, active: false },
    { month: "Nov", height: 45, active: false },
    { month: "Dec", height: 35, active: false },
  ];

  return (
    <div className="bg-flux-darkCard text-white rounded-3xl p-6 shadow-xl space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center">
            <Moon className="w-4 h-4 text-gray-300" />
          </div>
          <div>
            <h3 className="font-extrabold text-base tracking-tight text-white">Seasonal Forecast & Risk</h3>
            <p className="text-[11px] text-gray-400 font-medium">Predictive expenditure curve for upcoming season</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-gray-300 cursor-pointer">
          <span>Monthly</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Main Metrics Side-by-Side */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-baseline gap-2">
          <div className="w-1.5 h-6 rounded-full bg-flux-lime" />
          <div>
            <div className="text-2xl font-black tracking-tight text-white">
              {formatRupee(expectedSpend)}
            </div>
            <span className="text-[11px] font-semibold text-gray-400">Next Kharif Estimate</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2">
          <div className="w-1.5 h-6 rounded-full bg-flux-purple" />
          <div>
            <div className="text-2xl font-black tracking-tight text-white">
              {formatRupee(budgetAmount)}
            </div>
            <span className="text-[11px] font-semibold text-dangerRed-400 font-bold">
              Target Budget (Over by ₹3.5k)
            </span>
          </div>
        </div>
      </div>

      {/* Glowing Vertical Bar Chart Visual (Matching Reference Screenshot!) */}
      <div className="pt-4">
        <div className="h-32 flex items-end justify-between gap-2 px-2">
          {barData.map((b) => (
            <div key={b.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              {b.active ? (
                <div className="w-full flex gap-1 h-full items-end">
                  <div
                    className="flex-1 bg-flux-lime rounded-t-md transition-all duration-500 shadow-[0_0_12px_rgba(210,242,109,0.5)]"
                    style={{ height: `${b.height}%` }}
                  />
                  <div
                    className="flex-1 bg-flux-purple rounded-t-md transition-all duration-500 shadow-[0_0_12px_rgba(180,167,214,0.5)]"
                    style={{ height: `${b.height - 15}%` }}
                  />
                </div>
              ) : (
                <div
                  className="w-full bg-white/10 rounded-t-md hover:bg-white/20 transition-all"
                  style={{
                    height: `${b.height}%`,
                    backgroundImage: "linear-gradient(45deg, rgba(255,255,255,0.05) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.05) 75%, transparent 75%, transparent)",
                    backgroundSize: "8px 8px",
                  }}
                />
              )}
              <span className={`text-[10px] font-bold ${b.active ? "text-flux-lime" : "text-gray-400"}`}>
                {b.month}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
