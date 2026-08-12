"use client";

import { useState } from "react";
import { RefreshCw, X, Loader2, AlertTriangle } from "lucide-react";

interface ResetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function ResetDemoModal({ isOpen, onClose, onSuccess }: ResetModalProps) {
  const [isResetting, setIsResetting] = useState(false);

  if (!isOpen) return null;

  const handleReset = async () => {
    setIsResetting(true);
    try {
      const res = await fetch("/api/demo/reset", { method: "POST" });
      if (res.ok) {
        onSuccess();
        onClose();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative border border-gray-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-xl hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-3 text-earth-800">
          <AlertTriangle className="w-6 h-6 text-earth-700" />
          <h3 className="font-extrabold text-lg text-gray-900">Reset Farm Data to Baseline?</h3>
        </div>

        <p className="text-xs font-semibold text-gray-700 leading-relaxed mb-4">
          This will restore the original baseline farm scenario for Ramesh Kumar (Rice/Kharif dataset, fertilizer anomaly, and Kharif 2026 budget risk).
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            disabled={isResetting}
            className="flex-1 py-3 bg-flux-sidebar hover:bg-black text-white font-extrabold text-xs rounded-xl shadow-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            {isResetting ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4 text-flux-lime" />}
            Reset Baseline Data
          </button>
          <button
            onClick={onClose}
            className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold text-xs rounded-xl transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
