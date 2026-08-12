"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/ui/Sidebar";
import { TopHeader } from "@/components/ui/TopHeader";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import { EditFieldModal } from "@/components/ui/EditFieldModal";
import { ResetDemoModal } from "@/components/ui/ResetDemoModal";
import { formatRupee } from "@/lib/formatting";
import { MapPin, Users, Calculator, Loader2, Edit3 } from "lucide-react";

export default function FieldsPage() {
  const [fields, setFields] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedFieldToEdit, setSelectedFieldToEdit] = useState<any | null>(null);
  const [isEditLandOpen, setIsEditLandOpen] = useState(false);
  const [isResetOpen, setIsResetOpen] = useState(false);

  // Shared expense calculator state
  const [totalExpense, setTotalExpense] = useState("6000");
  const [rameshPaid, setRameshPaid] = useState("4000");
  const [sureshPaid, setSureshPaid] = useState("2000");

  const fetchFields = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/fields");
      if (res.ok) {
        const data = await res.json();
        setFields(data.fields || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFields();
  }, []);

  const handleOpenEdit = (f: any) => {
    setSelectedFieldToEdit(f);
    setIsEditLandOpen(true);
  };

  const total = parseFloat(totalExpense) || 0;
  const rPaid = parseFloat(rameshPaid) || 0;
  const sPaid = parseFloat(sureshPaid) || 0;
  const equalShare = total / 2;
  const sureshOwesRamesh = rPaid - equalShare;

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
          onOpenEditLandSize={() => handleOpenEdit(currentField)}
        />

        <div className="mb-6">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <MapPin className="w-7 h-7 text-flux-purple" />
            Farm Fields & Land Size Management
          </h1>
          <p className="text-xs text-gray-500 font-medium">Manage field acreage, crop types, and shared co-farmer expense balances</p>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {loading ? (
            <div className="p-12 text-center text-xs font-bold text-gray-500 flex items-center justify-center gap-2 col-span-2">
              <Loader2 className="w-4 h-4 animate-spin text-flux-sidebar" />
              Loading registered farm fields...
            </div>
          ) : (
            fields.map((f) => {
              const totalSpend = (f.transactions || []).reduce((sum: number, t: any) => sum + t.amount, 0);
              const costPerAcre = Math.round(totalSpend / (f.area || 1));

              return (
                <div key={f.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-4 relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-black text-xl text-gray-900">{f.name}</h3>
                      <span className="text-xs font-extrabold text-flux-purple">{f.crop} • {f.area} acres</span>
                    </div>

                    <button
                      onClick={() => handleOpenEdit(f)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-flux-lime hover:bg-flux-limeHover text-flux-sidebar font-extrabold text-xs rounded-full shadow-xs transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit Land Size
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/70">
                      <span className="text-gray-400 block text-[10px] font-bold uppercase">Total Seasonal Spend</span>
                      <span className="font-black text-gray-900 text-base">{formatRupee(totalSpend)}</span>
                    </div>
                    <div className="bg-flux-lime/20 p-3.5 rounded-2xl border border-flux-lime/40">
                      <span className="text-farm-900 block text-[10px] font-bold uppercase">Cost / Acre</span>
                      <span className="font-black text-gray-900 text-base">{formatRupee(costPerAcre)}</span>
                    </div>
                  </div>

                  {f.members && f.members.length > 0 && (
                    <div className="pt-2 border-t border-gray-100">
                      <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1 mb-2">
                        <Users className="w-3.5 h-3.5 text-flux-purple" />
                        Co-Farmers on Field:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {f.members.map((m: any) => (
                          <span key={m.id} className="text-xs px-3 py-1 rounded-full bg-gray-100 font-bold text-gray-700">
                            {m.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Shared Field Expense Split Calculator */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-soft space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Calculator className="w-5 h-5 text-flux-sidebar" />
            <div>
              <h3 className="font-black text-gray-900 text-base">Shared Field Expense Split Calculator</h3>
              <p className="text-xs text-gray-500">Calculate net balances when sharing machinery or labor costs with family</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-gray-700 mb-1">Total Shared Expense (₹)</label>
              <input
                type="number"
                value={totalExpense}
                onChange={(e) => setTotalExpense(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-gray-200 font-bold focus:outline-none focus:ring-2 focus:ring-flux-lime"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Ramesh Paid (₹)</label>
              <input
                type="number"
                value={rameshPaid}
                onChange={(e) => setRameshPaid(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-gray-200 font-bold focus:outline-none focus:ring-2 focus:ring-flux-lime"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Suresh Paid (₹)</label>
              <input
                type="number"
                value={sureshPaid}
                onChange={(e) => setSureshPaid(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-gray-200 font-bold focus:outline-none focus:ring-2 focus:ring-flux-lime"
              />
            </div>
          </div>

          <div className="bg-flux-lime/20 rounded-2xl p-4 border border-flux-lime/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-extrabold text-gray-900 block">Equal Share: {formatRupee(equalShare)} each</span>
              <span className="text-gray-700 font-bold">
                {sureshOwesRamesh > 0
                  ? `Suresh owes Ramesh: ${formatRupee(sureshOwesRamesh)}`
                  : `Ramesh owes Suresh: ${formatRupee(Math.abs(sureshOwesRamesh))}`}
              </span>
            </div>
            <span className="px-3.5 py-1.5 bg-flux-sidebar font-extrabold text-white text-xs rounded-full shadow-xs">
              Net Balance Settled
            </span>
          </div>
        </div>
      </div>

      <MobileBottomNav />

      <EditFieldModal
        isOpen={isEditLandOpen}
        onClose={() => setIsEditLandOpen(false)}
        onSuccess={fetchFields}
        field={selectedFieldToEdit || currentField}
      />

      <ResetDemoModal
        isOpen={isResetOpen}
        onClose={() => setIsResetOpen(false)}
        onSuccess={fetchFields}
      />
    </div>
  );
}
