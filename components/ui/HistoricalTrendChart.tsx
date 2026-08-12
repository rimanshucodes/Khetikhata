"use client";

import { useState } from "react";
import { formatRupee } from "@/lib/formatting";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { LineChart as LineIcon } from "lucide-react";

interface HistoricalTrendProps {
  seasons: {
    seasonYear: number;
    seasonType: string;
    label: string;
    totalExpense: number;
    costPerAcre: number;
  }[];
}

export function HistoricalTrendChart({ seasons }: HistoricalTrendProps) {
  const [metricMode, setMetricMode] = useState<"costPerAcre" | "totalSpend">("costPerAcre");

  const chartData = seasons.map((s) => ({
    name: s.label,
    value: metricMode === "costPerAcre" ? s.costPerAcre : s.totalExpense,
    raw: s,
  }));

  return (
    <div className="bg-white rounded-2xl p-5 border border-farm-100 shadow-soft space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-farm-100 text-farm-700 flex items-center justify-center">
            <LineIcon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-extrabold text-gray-900 text-base">Historical Spending Trend</h3>
            <p className="text-xs text-gray-500 font-medium">Multi-season comparative expenditure tracking</p>
          </div>
        </div>

        {/* Mode Toggle Button */}
        <div className="inline-flex p-1 bg-gray-100 rounded-xl text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setMetricMode("costPerAcre")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              metricMode === "costPerAcre"
                ? "bg-white text-farm-900 shadow-xs font-bold"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Cost / Acre (Default)
          </button>
          <button
            onClick={() => setMetricMode("totalSpend")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              metricMode === "totalSpend"
                ? "bg-white text-farm-900 shadow-xs font-bold"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Total Spend
          </button>
        </div>
      </div>

      {/* Recharts Bar Chart */}
      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              formatter={(value: any) => [formatRupee(Number(value)), metricMode === "costPerAcre" ? "Cost / Acre" : "Total Spend"]}
              contentStyle={{ backgroundColor: "#ffffff", borderRadius: "12px", borderColor: "#c3e1ce", fontSize: "12px" }}
            />
            <Bar
              dataKey="value"
              fill={metricMode === "costPerAcre" ? "#32724e" : "#438e63"}
              radius={[8, 8, 0, 0]}
              barSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
