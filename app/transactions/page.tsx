"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/ui/Sidebar";
import { TopHeader } from "@/components/ui/TopHeader";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import { AddExpenseModal } from "@/components/forms/AddExpenseModal";
import { EditFieldModal } from "@/components/ui/EditFieldModal";
import { ResetDemoModal } from "@/components/ui/ResetDemoModal";
import { formatRupee, getCategoryLabel, getSeasonLabel } from "@/lib/formatting";
import { Search, Plus, Trash2, Loader2 } from "lucide-react";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [fields, setFields] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [seasonFilter, setSeasonFilter] = useState("ALL");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditLandOpen, setIsEditLandOpen] = useState(false);
  const [isResetOpen, setIsResetOpen] = useState(false);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const [tRes, fRes] = await Promise.all([
        fetch("/api/transactions"),
        fetch("/api/fields"),
      ]);
      if (tRes.ok) {
        const data = await tRes.json();
        setTransactions(data.transactions || []);
      }
      if (fRes.ok) {
        const data = await fRes.json();
        setFields(data.fields || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this transaction?")) return;
    try {
      const res = await fetch(`/api/transactions?id=${id}`, { method: "DELETE" });
      if (res.ok) fetchTransactions();
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = transactions.filter((t) => {
    const matchesSearch =
      (t.note || "").toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase()) ||
      t.crop.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === "ALL" || t.category === categoryFilter;
    const matchesSeason = seasonFilter === "ALL" || t.seasonType === seasonFilter;
    return matchesSearch && matchesCat && matchesSeason;
  });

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
          onOpenQuickAdd={() => setIsAddOpen(true)}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Farm Transactions</h1>
            <p className="text-xs text-gray-500 font-medium">Recorded agricultural expenditures and income</p>
          </div>

          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-flux-sidebar hover:bg-black text-white font-extrabold text-xs rounded-full shadow-md transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add New Expense
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-soft flex flex-col sm:flex-row items-center gap-3 mb-6">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by note, category, or crop..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-flux-lime"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-full border border-gray-200 text-xs font-bold bg-gray-50 text-gray-800"
            >
              <option value="ALL">All Categories</option>
              <option value="FERTILIZER">Fertilizer</option>
              <option value="LABOR">Labor</option>
              <option value="SEEDS">Seeds</option>
              <option value="EQUIPMENT">Equipment</option>
              <option value="PESTICIDE">Pesticide</option>
            </select>

            <select
              value={seasonFilter}
              onChange={(e) => setSeasonFilter(e.target.value)}
              className="px-3 py-2 rounded-full border border-gray-200 text-xs font-bold bg-gray-50 text-gray-800"
            >
              <option value="ALL">All Seasons</option>
              <option value="KHARIF">Kharif</option>
              <option value="RABI">Rabi</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-soft overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-xs font-bold text-gray-500 flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-flux-sidebar" />
              Loading transaction records...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-xs font-semibold text-gray-500">
              No matching farm transactions found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-900 font-extrabold uppercase text-[10px] tracking-wider">
                    <th className="p-4">Date</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Crop & Field</th>
                    <th className="p-4">Season</th>
                    <th className="p-4">Note</th>
                    <th className="p-4 text-right">Amount</th>
                    <th className="p-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((t) => (
                    <tr key={t.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="p-4 font-medium text-gray-600">
                        {new Date(t.date).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                      </td>
                      <td className="p-4 font-bold text-gray-900">
                        <span className="flex items-center gap-1.5">
                          {getCategoryLabel(t.category)}
                          {t.isUnusual && (
                            <span className="px-2 py-0.5 rounded-full bg-dangerRed-50 text-dangerRed-700 font-bold text-[9px]">
                              🔴 Unusual
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="p-4 font-medium text-gray-800">
                        {t.crop} {t.field ? `(${t.field.name})` : ""}
                      </td>
                      <td className="p-4 font-semibold text-gray-700">
                        {getSeasonLabel(t.seasonType, t.seasonYear)}
                      </td>
                      <td className="p-4 font-normal text-gray-600 max-w-xs truncate">
                        {t.note || "-"}
                      </td>
                      <td className="p-4 text-right font-extrabold text-sm text-gray-900">
                        {formatRupee(t.amount)}
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleDelete(t.id)}
                          className="p-1.5 text-gray-400 hover:text-dangerRed-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <MobileBottomNav />

      <AddExpenseModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={fetchTransactions}
      />

      <EditFieldModal
        isOpen={isEditLandOpen}
        onClose={() => setIsEditLandOpen(false)}
        onSuccess={fetchTransactions}
        field={currentField}
      />

      <ResetDemoModal
        isOpen={isResetOpen}
        onClose={() => setIsResetOpen(false)}
        onSuccess={fetchTransactions}
      />
    </div>
  );
}
