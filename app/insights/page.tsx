"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/ui/Sidebar";
import { TopHeader } from "@/components/ui/TopHeader";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import { EditFieldModal } from "@/components/ui/EditFieldModal";
import { ResetDemoModal } from "@/components/ui/ResetDemoModal";
import { DashboardAnalytics } from "@/lib/analytics";
import { formatRupee } from "@/lib/formatting";
import { Lightbulb, Share2, Cpu, Loader2 } from "lucide-react";

export default function InsightsPage() {
  const [data, setData] = useState<{ analytics: DashboardAnalytics; currentField: any } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditLandOpen, setIsEditLandOpen] = useState(false);
  const [isResetOpen, setIsResetOpen] = useState(false);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/analytics?seasonType=KHARIF&seasonYear=2025");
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
  }, []);

  const handleWhatsAppShare = () => {
    if (!data) return;
    const { analytics, currentField } = data;
    const text = `🌾 *KhetKhata Farm Summary*\n\nCrop: ${currentField.crop}\nSeason: Kharif 2025\nArea: ${currentField.area} acres\n\nTotal Spend: ${formatRupee(analytics.currentSeason.totalExpense)}\nCost/Acre: ${formatRupee(analytics.currentSeason.costPerAcre)}\n\n⚠ Fertilizer cost/acre: +15%\n\nNext Kharif Forecast: ${formatRupee(analytics.forecasts[0]?.predictedSpend || 21500)}\nBudget: ₹18,000\nRisk: ₹3,500 over budget\n\nTop Action:\nReview fertilizer spending before next season.\n\n_Sent via KhetKhata FarmLedger_`;
    const encoded = encodeURIComponent(text);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, "_blank");
  };

  const analytics = data?.analytics;
  const currentField = data?.currentField;

  return (
    <div className="min-h-screen flex bg-flux-canvas text-gray-900 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col p-4 sm:p-8 overflow-y-auto max-w-[1600px] mx-auto">
        <TopHeader
          currentField={currentField}
          seasonType="KHARIF"
          seasonYear={2025}
          onSeasonChange={() => {}}
          onOpenEditLandSize={() => setIsEditLandOpen(true)}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
              <Lightbulb className="w-7 h-7 text-flux-lime" />
              Decision Intelligence & Recommendations
            </h1>
            <p className="text-xs text-gray-500 font-medium">Explainable evidence-based insights generated from historical farm data</p>
          </div>

          <button
            onClick={handleWhatsAppShare}
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-full shadow-md transition-colors self-start sm:self-auto"
          >
            <Share2 className="w-4 h-4" />
            Share Summary via WhatsApp
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs font-bold text-gray-500 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-flux-sidebar" />
            Generating explainable decision intelligence...
          </div>
        ) : (
          <div className="space-y-6">
            {/* Ranked Recommendations List */}
            <div className="space-y-4">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-700">Ranked Actionable Recommendations</h2>

              {analytics?.recommendations.map((rec, idx) => (
                <div key={rec.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-3 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-flux-sidebar text-white font-black text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <h3 className="font-extrabold text-lg text-gray-900">{rec.title}</h3>
                    </div>
                    {rec.potentialAvoidableCost && (
                      <span className="text-xs font-extrabold px-3.5 py-1 rounded-full bg-flux-lime text-flux-sidebar shadow-xs">
                        {formatRupee(rec.potentialAvoidableCost)} potential avoidable cost
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                    <div className="bg-dangerRed-50/50 p-4 rounded-2xl border border-dangerRed-100">
                      <span className="text-[10px] font-bold text-dangerRed-700 uppercase tracking-wider block mb-1">
                        🔴 Problem
                      </span>
                      <p className="text-xs font-semibold text-gray-900 leading-relaxed">{rec.problem}</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                        📊 Evidence
                      </span>
                      <p className="text-xs font-semibold text-gray-800 leading-relaxed">{rec.evidence}</p>
                    </div>

                    <div className="bg-flux-lime/20 p-4 rounded-2xl border border-flux-lime/40">
                      <span className="text-[10px] font-bold text-farm-900 uppercase tracking-wider block mb-1">
                        ✅ Suggested Action
                      </span>
                      <p className="text-xs font-extrabold text-gray-900 leading-relaxed">{rec.action}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Transparency Section */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                <Cpu className="w-5 h-5 text-flux-purple" />
                <h3 className="font-black text-gray-900 text-base">Technical Transparency & Methodology</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                  <h4 className="font-extrabold text-gray-900 mb-1">Cost Efficiency</h4>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    Normalizes total input spending by cultivated area ({currentField?.area || 2.1} acres) to prevent misleading conclusions when land size changes.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                  <h4 className="font-extrabold text-gray-900 mb-1">Anomaly Detection</h4>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    Evaluates multi-signal transaction deviations against historical category medians and cost/acre distributions.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                  <h4 className="font-extrabold text-gray-900 mb-1">Forecasting Model</h4>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    Least-squares linear regression over strictly comparable crop & season observations with transparent residual planning ranges.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                  <h4 className="font-extrabold text-gray-900 mb-1">Financial Health</h4>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    Deterministic 0–100 score combining budget adherence (25%), cost efficiency (25%), anomaly control (20%), stability (15%), and balance (15%).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <MobileBottomNav />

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
    </div>
  );
}
