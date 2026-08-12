"use client";

import { useState } from "react";
import { FinancialHealthBreakdown } from "@/lib/financialHealth";
import { Info, TrendingDown, TrendingUp, HelpCircle } from "lucide-react";
import { ScoreBreakdownModal } from "./ScoreBreakdownModal";

interface HealthGaugeProps {
  health: FinancialHealthBreakdown;
}

export function FinancialHealthGauge({ health }: HealthGaugeProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-farm-600 border-farm-500 bg-farm-50";
    if (score >= 65) return "text-amber-600 border-amber-500 bg-amber-50";
    return "text-dangerRed-600 border-dangerRed-500 bg-dangerRed-50";
  };

  const getStrokeColor = (score: number) => {
    if (score >= 80) return "#32724e";
    if (score >= 65) return "#d97706";
    return "#dc2626";
  };

  // SVG Circular Gauge parameters
  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (health.score / 100) * circumference;

  return (
    <>
      <div className="bg-white rounded-2xl p-5 border border-farm-100 shadow-soft flex flex-col items-center text-center relative overflow-hidden">
        <div className="flex items-center justify-between w-full mb-3">
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-farm-800">Farm Financial Health</h3>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-gray-400 hover:text-farm-700 transition-colors"
            title="Explain score calculation"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>

        {/* Circular Gauge SVG */}
        <div className="relative my-2 flex items-center justify-center">
          <svg width={size} height={size} className="transform -rotate-90">
            {/* Background Track */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#e5e7eb"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            {/* Value Track */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={getStrokeColor(health.score)}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-gray-900 tracking-tight">{health.score}</span>
            <span className="text-[11px] font-semibold text-gray-400">/ 100</span>
          </div>
        </div>

        {/* Score Change Indicator */}
        <div className="mt-2 flex items-center justify-center gap-1 text-xs font-semibold">
          {health.change < 0 ? (
            <span className="text-dangerRed-600 flex items-center gap-0.5 bg-dangerRed-50 px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3.5 h-3.5" />
              {Math.abs(health.change)} pts from last season
            </span>
          ) : (
            <span className="text-farm-600 flex items-center gap-0.5 bg-farm-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" />
              +{health.change} pts from last season
            </span>
          )}
        </div>

        {/* Why change trigger button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-3 text-xs font-semibold text-farm-700 hover:text-farm-900 underline flex items-center gap-1 transition-colors"
        >
          Why did my score change? →
        </button>
      </div>

      <ScoreBreakdownModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        health={health}
      />
    </>
  );
}
