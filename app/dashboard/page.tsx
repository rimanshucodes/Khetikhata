"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/ui/Sidebar";
import { TopHeader } from "@/components/ui/TopHeader";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import { ExpenseBubbleCard } from "@/components/ui/ExpenseBubbleCard";
import { DarkForecastCard } from "@/components/ui/DarkForecastCard";
import { ScoreBreakdownModal } from "@/components/ui/ScoreBreakdownModal";
import { AlertCardsSection } from "@/components/ui/AlertCardsSection";
import { WhatChangedSection } from "@/components/ui/WhatChangedSection";
import { CategoryBreakdownChart } from "@/components/ui/CategoryBreakdownChart";
import { HistoricalTrendChart } from "@/components/ui/HistoricalTrendChart";
import { VoiceExpenseModal } from "@/components/forms/VoiceExpenseModal";
import { AddExpenseModal } from "@/components/forms/AddExpenseModal";
import { EditFieldModal } from "@/components/ui/EditFieldModal";
import { ResetDemoModal } from "@/components/ui/ResetDemoModal";
import { DashboardAnalytics } from "@/lib/analytics";
import { Mic, Plus, Heart, Activity, Loader2, HelpCircle, ArrowRight } from "lucide-react";
import { formatRupee, formatPercent } from "@/lib/formatting";

export default function DashboardPage() {
  const [data, setData] = useState<{
    analytics: DashboardAnalytics;
    fields: any[];
    currentField: any;
    user: { name: string; email: string };
  } | null>(null);

  const [seasonType, setSeasonType] = useState("KHARIF");
  const [seasonYear, setSeasonYear] = useState(2025);

  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditLandOpen, setIsEditLandOpen] = useState(false);
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [isHealthModalOpen, setIsHealthModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/analytics?seasonType=${seasonType}&seasonYear=${seasonYear}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [seasonType, seasonYear]);

  if (loading && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-flux-canvas">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-flux-sidebar animate-spin" />
          <p className="text-xs font-bold text-gray-700">Loading KhetKhata Dashboard...</p>
        </div>
      </div>
    );
  }

  const analytics = data?.analytics;
  const currentField = data?.currentField;

  return (
    <div className="min-h-screen flex bg-flux-canvas text-gray-900 font-sans">
      {/* Left Flux Sidebar */}
      <Sidebar />

      {/* Main Inner Canvas */}
      <div className="flex-1 flex flex-col p-4 sm:p-8 overflow-y-auto max-w-[1600px] mx-auto">
        <TopHeader
          userName={data?.user?.name}
          userEmail={data?.user?.email}
          currentField={currentField}
          seasonType={seasonType}
          seasonYear={seasonYear}
          onSeasonChange={(s) => setSeasonType(s)}
          onOpenEditLandSize={() => setIsEditLandOpen(true)}
          onOpenQuickAdd={() => setIsAddOpen(true)}
        />

        {/* Dashboard Title & Subheading */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Farm Financial Intelligence</h1>
            <p className="text-xs text-gray-500 font-medium">Take control of your agricultural costs today!</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsEditLandOpen(true)}
              className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-200 rounded-full text-xs font-extrabold text-gray-900 shadow-xs transition-colors"
            >
              ✏️ Edit Land Size ({currentField?.area || 2.1} acres)
            </button>

            <button
              onClick={() => setIsResetOpen(true)}
              className="px-4 py-2 bg-flux-lime hover:bg-flux-limeHover text-flux-sidebar rounded-full text-xs font-extrabold shadow-sm transition-colors"
            >
              Reset Baseline
            </button>
          </div>
        </div>

        {analytics && (
          <div className="space-y-6">
            {/* Top Screenshot-Matching Card Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Column: Overlapping Circle Bubble Card (4 Cols) */}
              <div className="lg:col-span-4">
                <ExpenseBubbleCard currentSeason={analytics.currentSeason} />
              </div>

              {/* Right Column: Upper Row Stats + Dark Forecast Card (8 Cols) */}
              <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
                {/* Upper Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Card: Cost / Acre */}
                  <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-soft flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gray-100 text-gray-800 flex items-center justify-center font-bold">
                          <Heart className="w-4 h-4 text-gray-900" />
                        </div>
                        <span className="font-extrabold text-sm text-gray-900">Cost / Acre</span>
                      </div>
                      <span className="text-xs text-gray-400 font-semibold">Avg 20k/acre</span>
                    </div>

                    <div className="my-2">
                      <span className="text-3xl font-black text-gray-900 tracking-tight">
                        {formatRupee(analytics.currentSeason.costPerAcre)}
                      </span>
                      <span className="text-xs font-semibold text-gray-400 block">/ acre this season</span>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-gray-100 text-xs font-bold">
                      <Activity className="w-4 h-4 text-flux-purple" />
                      <span className="text-gray-700">Area: {currentField?.area} acres</span>
                    </div>
                  </div>

                  {/* Card: Financial Health Score (Wellness Index Style!) */}
                  <div
                    onClick={() => setIsHealthModalOpen(true)}
                    className="bg-white rounded-3xl p-5 border border-gray-100 shadow-soft flex flex-col justify-between cursor-pointer hover:border-flux-lime transition-all relative overflow-hidden group"
                  >
                    <div className="flex items-center justify-between z-10">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gray-100 text-gray-800 flex items-center justify-center font-bold">
                          %
                        </div>
                        <span className="font-extrabold text-sm text-gray-900">Financial Health</span>
                      </div>
                      <HelpCircle className="w-4 h-4 text-gray-400 group-hover:text-flux-sidebar" />
                    </div>

                    <div className="my-2 z-10">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-gray-900 tracking-tight">
                          {analytics.healthScore.score}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-flux-lime text-flux-sidebar font-extrabold text-[11px]">
                          +10%
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-gray-400">Score out of 100</span>
                    </div>

                    {/* Dotted pattern visual matching reference screenshot! */}
                    <div className="grid grid-cols-8 gap-1.5 opacity-60 pt-2 z-10">
                      {Array.from({ length: 24 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i % 3 === 0 ? "bg-flux-purple" : i % 2 === 0 ? "bg-flux-lime" : "bg-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Dark Forecast Analytics Card (Matching Sleep Analysis in Screenshot!) */}
                <DarkForecastCard
                  forecast={analytics.forecasts[0]}
                  budgetRisk={analytics.budgetRisks.find((r) => r.category === "FERTILIZER")}
                />
              </div>
            </div>

            {/* Needs Attention Alerts & What Changed */}
            <AlertCardsSection
              costPerAcreChangePct={analytics.whatChanged.costPerAcreChangePct}
              fertilizerCostPerAcre={analytics.currentSeason.costPerAcre}
              budgetRisk={analytics.budgetRisks.find((r) => r.status === "OVER_BUDGET")}
              anomalies={analytics.anomalies}
            />

            <WhatChangedSection summary={analytics.whatChanged} />

            {/* Category Distribution & Historical Trend Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CategoryBreakdownChart categories={analytics.currentSeason.categories} />
              <HistoricalTrendChart seasons={analytics.historicalSeasons} />
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Button for Voice */}
      <div className="fixed bottom-20 md:bottom-8 right-6 z-40">
        <button
          onClick={() => setIsVoiceOpen(true)}
          className="flex items-center gap-2 px-5 py-3.5 bg-flux-sidebar hover:bg-black text-white font-extrabold text-xs rounded-full shadow-elevated transition-all transform active:scale-95 border border-gray-700"
        >
          <Mic className="w-5 h-5 text-flux-lime" />
          <span>🎙 Add by Voice</span>
        </button>
      </div>

      <MobileBottomNav />

      {/* Modals */}
      <VoiceExpenseModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onSuccess={fetchAnalytics}
        fieldId={currentField?.id}
      />

      <AddExpenseModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={fetchAnalytics}
        fieldId={currentField?.id}
        crop={currentField?.crop}
      />

      <EditFieldModal
        isOpen={isEditLandOpen}
        onClose={() => setIsEditLandOpen(false)}
        onSuccess={fetchAnalytics}
        field={currentField}
      />

      <ResetDemoModal
        isOpen={isResetOpen}
        onClose={() => setIsResetOpen(false)}
        onSuccess={fetchAnalytics}
      />

      {analytics && (
        <ScoreBreakdownModal
          isOpen={isHealthModalOpen}
          onClose={() => setIsHealthModalOpen(false)}
          health={analytics.healthScore}
        />
      )}
    </div>
  );
}
