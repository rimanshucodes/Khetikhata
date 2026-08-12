"use client";

import { useState, useEffect } from "react";
import { X, Save, Loader2, MapPin } from "lucide-react";

interface EditFieldModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  field: {
    id: string;
    name: string;
    area: number;
    crop: string;
  } | null;
}

export function EditFieldModal({ isOpen, onClose, onSuccess, field }: EditFieldModalProps) {
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [crop, setCrop] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (field) {
      setName(field.name || "");
      setArea(field.area ? String(field.area) : "2.1");
      setCrop(field.crop || "Rice");
    }
  }, [field]);

  if (!isOpen || !field) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!area || Number(area) <= 0) {
      setError("Please enter a valid land size (> 0 acres)");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/fields", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: field.id,
          name,
          area: Number(area),
          crop,
        }),
      });

      if (res.ok) {
        onSuccess();
        onClose();
      } else {
        const json = await res.json();
        setError(json.error || "Failed to update land size");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative border border-gray-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-lime-100 text-lime-800 flex items-center justify-center font-bold">
            <MapPin className="w-5 h-5 text-farm-800" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl text-gray-900 tracking-tight">Edit Land Size & Field</h3>
            <p className="text-xs font-semibold text-gray-500">Update land area to recalculate cost per acre</p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-dangerRed-50 border border-dangerRed-100 text-xs font-bold text-dangerRed-700 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Field Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 font-bold text-xs text-gray-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Land Size / Cultivated Area (Acres) *
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.1"
                min="0.1"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. 2.1"
                className="w-full pl-3.5 pr-16 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 font-extrabold text-base text-gray-900"
              />
              <span className="absolute right-3.5 top-3 text-xs font-bold text-gray-400 uppercase">
                Acres
              </span>
            </div>
            <p className="text-[11px] font-medium text-gray-500 mt-1">
              💡 Changing land size automatically updates all seasonal cost/acre metrics and forecasts!
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Primary Crop *
            </label>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-farm-600 text-xs font-bold text-gray-800"
            >
              <option value="Rice">Rice (Paddy)</option>
              <option value="Wheat">Wheat</option>
              <option value="Cotton">Cotton</option>
              <option value="Maize">Maize</option>
              <option value="Sugarcane">Sugarcane</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-farm-900 hover:bg-black text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save & Recalculate Analytics
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
