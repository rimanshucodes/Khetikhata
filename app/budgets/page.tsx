"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/ui/Sidebar";
import { TopHeader } from "@/components/ui/TopHeader";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import { EditFieldModal } from "@/components/ui/EditFieldModal";
import { ResetDemoModal } from "@/components/ui/ResetDemoModal";
import { formatRupee, getCategoryLabel } from "@/lib/formatting";
import { Wallet, AlertCircle, CheckCircle2, Loader2, Save } from "lucide-react";

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<any[]>([]);
  const [forecasts, setForecasts] = useState<any[]>([]);
  const [fields, setFields] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [isEditLandOpen, setIsEditLandOpen] = useState(false);
  const [isResetOpen, setIsResetOpen] = useState(false);

  const [category, setCategory] = useState("FERTILIZER");
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bRes, aRes, fRes] = await Promise.all([
        fetch("/api/budgets"),
        fetch("/api/analytics?seasonType=KHARIF&seasonYear=2025"),
        fetch("/api/fields"),
      ]);

      if (bRes.ok) {
        const bJson = await bRes.json();
        setBudgets(bJson.budgets || []);
      }
      if (aRes.ok) {
        const aJson = await aRes.json();
        setForecasts(aJson.analytics?.forecasts || []);
      }
      if (fRes.ok) {
        const fJson = await fRes.json();
        setFields(fJson.fields || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSaveBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    setSaving(true);
    try {
      const res = await fetch("/api/budgets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          crop: "Rice",
          seasonType: "KHARIF",
          seasonYear: 2026,
          amount: Number(amount),
        }),
      });

      if (res.ok) {
        fetchData();
        setAmount("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const currentField = fields[0];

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

        <div className="mb-6">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <Wallet className="w-7 h-7 text-flux-purple" />
            Seasonal Budget Controls (Kharif 2026)
          </h1>
          <p className="text-xs text-gray-500 font-medium">Set target category budgets and monitor risk gaps against forecast</p>
        </div>

        {/* Set Budget Form Card */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft mb-6">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-800 mb-4">Set Target Category Budget</h3>
          <form onSubmit={handleSaveBudget} className="flex flex-col sm:flex-row items-end gap-3">
            <div className="w-full sm:w-1/3">
              <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-full border border-gray-200 text-xs font-bold bg-gray-50 focus:outline-none"
              >
                <option value="FERTILIZER">Fertilizer</option>
                <option value="LABOR">Labor</option>
                <option value="SEEDS">Seeds</option>
                <option value="EQUIPMENT">Equipment</option>
              </select>
            </div>

            <div className="w-full sm:w-1/3">
              <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">Target Amount (₹ INR)</label>
              <input
                type="number"
                required
                placeholder="e.g. 18000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-gray-200 text-xs font-bold focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-6 py-2.5 bg-flux-sidebar hover:bg-black text-white font-extrabold text-xs rounded-full shadow-md flex items-center justify-center gap-1.5 transition-colors"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Target Budget
            </button>
          </form>
        </div>

        {/* Forecast vs Budget Grid */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-700">Upcoming Season (Kharif 2026) Forecast vs Budget</h3>

          {loading ? (
            <div className="p-12 text-center text-xs font-bold text-gray-500 flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-flux-sidebar" />
              Loading budget controls...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {forecasts.map((fc) => {
                const b = budgets.find((tb) => tb.category === fc.category && tb.seasonYear === 2026);
                const budgetAmt = b ? b.amount : 0;
                const gap = fc.predictedSpend - budgetAmt;
                const isOver = budgetAmt > 0 && gap > 0;
                const pctUsed = budgetAmt > 0 ? (fc.predictedSpend / budgetAmt) * 100 : 0;

                return (
                  <div key={fc.category} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-lg text-gray-900">{getCategoryLabel(fc.category)}</h4>
                      {budgetAmt === 0 ? (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">No Budget Set</span>
                      ) : isOver ? (
                        <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-dangerRed-50 text-dangerRed-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Over Budget (+{formatRupee(gap)})
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-flux-lime/30 text-farm-900 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-farm-800" />
                          Within Budget (Headroom: {formatRupee(Math.abs(gap))})
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200/70">
                        <span className="text-gray-400 block text-[10px] font-bold uppercase">Forecast Spend</span>
                        <span className="font-black text-gray-900 text-base">{formatRupee(fc.predictedSpend)}</span>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200/70">
                        <span className="text-gray-400 block text-[10px] font-bold uppercase">Target Budget</span>
                        <span className="font-black text-farm-900 text-base">{budgetAmt > 0 ? formatRupee(budgetAmt) : "Unset"}</span>
                      </div>
                    </div>

                    {budgetAmt > 0 && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold text-gray-500">
                          <span>Usage Ratio</span>
                          <span>{pctUsed.toFixed(0)}%</span>
                        </div>
                        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${isOver ? "bg-dangerRed-500" : "bg-flux-lime"}`}
                            style={{ width: `${Math.min(100, pctUsed)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <MobileBottomNav />

      <EditFieldModal
        isOpen={isEditLandOpen}
        onClose={() => setIsEditLandOpen(false)}
        onSuccess={fetchData}
        field={currentField}
      />

      <ResetDemoModal
        isOpen={isResetOpen}
        onClose={() => setIsResetOpen(false)}
        onSuccess={fetchData}
      />
    </div>
  );
}
