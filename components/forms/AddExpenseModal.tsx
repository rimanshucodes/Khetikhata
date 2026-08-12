"use client";

import { useState } from "react";
import { X, Plus, Loader2 } from "lucide-react";

interface AddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  fieldId?: string;
  crop?: string;
}

export function AddExpenseModal({ isOpen, onClose, onSuccess, fieldId, crop = "Rice" }: AddModalProps) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("FERTILIZER");
  const [selectedCrop, setSelectedCrop] = useState(crop);
  const [seasonType, setSeasonType] = useState("KHARIF");
  const [seasonYear, setSeasonYear] = useState(2025);
  const [note, setNote] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fieldId,
          type: "EXPENSE",
          category,
          amount: Number(amount),
          crop: selectedCrop,
          seasonType,
          seasonYear: Number(seasonYear),
          note,
        }),
      });

      if (res.ok) {
        onSuccess();
        onClose();
        setAmount("");
        setNote("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative border border-farm-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-extrabold text-lg text-gray-900 mb-1">Add Farm Expense</h3>
        <p className="text-xs text-gray-500 mb-4">Record new input cost transaction</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Amount (₹ INR) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 18500"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 font-bold text-gray-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 text-xs font-bold text-gray-800"
              >
                <option value="FERTILIZER">Fertilizer</option>
                <option value="LABOR">Labor</option>
                <option value="SEEDS">Seeds</option>
                <option value="EQUIPMENT">Equipment</option>
                <option value="PESTICIDE">Pesticide</option>
                <option value="IRRIGATION">Irrigation</option>
                <option value="TRANSPORT">Transport</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Crop *
              </label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 text-xs font-bold text-gray-800"
              >
                <option value="Rice">Rice (Paddy)</option>
                <option value="Wheat">Wheat</option>
                <option value="Cotton">Cotton</option>
                <option value="Maize">Maize</option>
                <option value="Sugarcane">Sugarcane</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Season *
              </label>
              <select
                value={seasonType}
                onChange={(e) => setSeasonType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 text-xs font-bold text-gray-800"
              >
                <option value="KHARIF">Kharif</option>
                <option value="RABI">Rabi</option>
                <option value="ZAID">Zaid</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Year *
              </label>
              <input
                type="number"
                value={seasonYear}
                onChange={(e) => setSeasonYear(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 text-xs font-bold text-gray-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Note / Description (Optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. DAP bag purchase receipt #402"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 text-xs font-medium text-gray-800"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-farm-600 hover:bg-farm-700 text-white font-bold text-sm rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Save Transaction & Recalculate
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
