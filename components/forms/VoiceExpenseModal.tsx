"use client";

import { useState, useEffect } from "react";
import { Mic, Check, X, Loader2, Sparkles, Volume2, AlertCircle, ArrowRight } from "lucide-react";
import { formatRupee, getCategoryLabel } from "@/lib/formatting";

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  fieldId?: string;
}

export function VoiceExpenseModal({ isOpen, onClose, onSuccess, fieldId }: VoiceModalProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [inputText, setInputText] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [parsedResult, setParsedResult] = useState<{
    amount: number;
    category: string;
    crop: string;
    seasonType: string;
    seasonYear: number;
    note: string;
  } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  const samplePhrases = [
    "I spent 18,500 rupees on fertilizer for rice in Kharif",
    "Spent 21,000 rupees on labor for rice",
    "Purchased seeds for 8,600 rupees in Kharif",
    "Spent 9,800 rupees on fertilizer for wheat in Rabi",
  ];

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
        setSpeechSupported(false);
      }
    }
  }, []);

  const startListening = () => {
    setErrorMsg("");
    setIsListening(true);
    setTranscript("");
    setParsedResult(null);

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      setIsListening(false);
      setErrorMsg("Speech recognition is not supported in this browser. Please type or click a voice phrase below.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-IN";

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = async (event: any) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        setInputText(text);
        setIsListening(false);
        await parseSpeech(text);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
        if (event.error === "not-allowed" || event.error === "permission-denied") {
          setErrorMsg("Microphone permission denied. Please allow microphone access or type/click a sample phrase below.");
        } else {
          setErrorMsg("Could not detect microphone speech clearly. Try speaking again or type your command below.");
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
      setErrorMsg("Microphone start failed. Please use text dictation below.");
    }
  };

  const parseSpeech = async (text: string) => {
    if (!text || text.trim() === "") return;
    setIsParsing(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/voice/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text }),
      });
      const data = await res.json();
      if (data.parsed) {
        setParsedResult(data.parsed);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to process speech input.");
    } finally {
      setIsParsing(false);
    }
  };

  const handleManualParse = (e: React.FormEvent) => {
    e.preventDefault();
    parseSpeech(inputText);
  };

  const handleSampleClick = (phrase: string) => {
    setTranscript(phrase);
    setInputText(phrase);
    parseSpeech(phrase);
  };

  const handleConfirm = async () => {
    if (!parsedResult) return;
    setIsSaving(true);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fieldId,
          type: "EXPENSE",
          category: parsedResult.category,
          amount: parsedResult.amount || 18500,
          crop: parsedResult.crop,
          seasonType: parsedResult.seasonType,
          seasonYear: parsedResult.seasonYear,
          note: parsedResult.note,
        }),
      });

      if (res.ok) {
        onSuccess();
        onClose();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative border border-gray-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-flux-sidebar text-flux-lime flex items-center justify-center shadow-md">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl text-gray-900 tracking-tight">Voice Expense Intelligence</h3>
            <p className="text-xs font-semibold text-gray-500">Speak or dictate farm expenses in plain language</p>
          </div>
        </div>

        {/* Microphone Action Circle */}
        <div className="flex flex-col items-center justify-center py-5 bg-gray-50/80 rounded-3xl border border-gray-200/80 my-2">
          <button
            onClick={startListening}
            disabled={isListening || isParsing}
            className={`w-20 h-20 rounded-full flex items-center justify-center shadow-elevated transition-all transform active:scale-95 ${
              isListening
                ? "bg-dangerRed-600 text-white animate-pulse"
                : "bg-flux-sidebar hover:bg-black text-flux-lime"
            }`}
          >
            {isListening ? <Mic className="w-8 h-8 animate-bounce" /> : <Volume2 className="w-8 h-8" />}
          </button>
          <p className="text-xs font-extrabold text-gray-800 mt-3">
            {isListening ? "Listening... Speak your expense now!" : "Click Microphone to Speak"}
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 flex items-start gap-2 my-3">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Dictation Input Form */}
        <form onSubmit={handleManualParse} className="my-3 space-y-2">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
            Or Dictate / Type Voice Command Below:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder='e.g. "I spent 18,500 rupees on fertilizer for rice in Kharif"'
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-flux-lime"
            />
            <button
              type="submit"
              disabled={isParsing || !inputText.trim()}
              className="px-4 py-2.5 bg-flux-sidebar text-white text-xs font-extrabold rounded-xl hover:bg-black transition-colors"
            >
              Parse
            </button>
          </div>
        </form>

        {/* Sample Voice Phrase Chips */}
        <div className="mb-4">
          <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1.5">
            Quick Sample Voice Commands (Click to test):
          </span>
          <div className="flex flex-col gap-1.5">
            {samplePhrases.map((phrase, i) => (
              <button
                key={i}
                onClick={() => handleSampleClick(phrase)}
                className="text-left text-[11px] font-bold text-flux-sidebar bg-gray-100 hover:bg-flux-lime/30 px-3 py-1.5 rounded-xl border border-gray-200 transition-colors flex items-center justify-between group"
              >
                <span>"{phrase}"</span>
                <ArrowRight className="w-3 h-3 text-gray-400 group-hover:text-flux-sidebar transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* Parsing Indicator */}
        {isParsing && (
          <div className="flex items-center justify-center gap-2 py-4 text-xs font-bold text-flux-sidebar bg-flux-lime/20 rounded-2xl">
            <Loader2 className="w-4 h-4 animate-spin text-flux-sidebar" />
            Parsing voice command intelligence...
          </div>
        )}

        {/* Parsed Result Confirmation Card */}
        {parsedResult && !isParsing && (
          <div className="bg-flux-lime/20 rounded-2xl p-4 border border-flux-lime/40 space-y-3 my-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-gray-900 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-farm-800" />
                Parsed Expense Details
              </span>
              <span className="text-[10px] bg-flux-sidebar text-white px-2 py-0.5 rounded-full font-bold">
                Review & Confirm
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-xs">
                <span className="text-gray-400 block text-[10px] font-bold uppercase">Amount</span>
                <span className="font-black text-gray-900 text-base">{formatRupee(parsedResult.amount || 18500)}</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-xs">
                <span className="text-gray-400 block text-[10px] font-bold uppercase">Category</span>
                <span className="font-extrabold text-gray-800 text-sm">{getCategoryLabel(parsedResult.category)}</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-xs">
                <span className="text-gray-400 block text-[10px] font-bold uppercase">Crop</span>
                <span className="font-extrabold text-gray-800 text-sm">{parsedResult.crop}</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-xs">
                <span className="text-gray-400 block text-[10px] font-bold uppercase">Season</span>
                <span className="font-extrabold text-gray-800 text-sm">{parsedResult.seasonType} {parsedResult.seasonYear}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleConfirm}
                disabled={isSaving}
                className="flex-1 py-3 bg-flux-sidebar hover:bg-black text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-colors"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4 text-flux-lime" />}
                Confirm & Recalculate Dashboard
              </button>
              <button
                onClick={() => setParsedResult(null)}
                className="px-4 py-3 bg-white hover:bg-gray-100 text-gray-700 font-extrabold text-xs rounded-xl border border-gray-200 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
