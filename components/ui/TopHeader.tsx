"use client";

import { useState } from "react";
import { Search, Bell, Calendar, ChevronDown, MapPin, Edit3 } from "lucide-react";

interface TopHeaderProps {
  userName?: string;
  userEmail?: string;
  currentField?: {
    id: string;
    name: string;
    area: number;
    crop: string;
  };
  seasonType: string;
  seasonYear: number;
  onSeasonChange: (season: string) => void;
  onOpenEditLandSize: () => void;
  onOpenQuickAdd?: () => void;
}

export function TopHeader({
  userName = "Ramesh Kumar",
  userEmail = "demo@khetkhata.app",
  currentField,
  seasonType,
  seasonYear,
  onSeasonChange,
  onOpenEditLandSize,
  onOpenQuickAdd,
}: TopHeaderProps) {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      {/* User Profile Pill & Greeting */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-flux-purple to-flux-lime p-0.5 shadow-md">
          <div className="w-full h-full rounded-full bg-flux-sidebar flex items-center justify-center font-black text-white text-sm">
            {userName.charAt(0)}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-black text-xl text-gray-900 tracking-tight">{userName}</h2>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500 font-medium">{userEmail}</p>
        </div>
      </div>

      {/* Center/Right Action Controls */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Land Size Editable Pill */}
        {currentField && (
          <button
            onClick={onOpenEditLandSize}
            className="flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-flux-lime/20 border border-gray-200 rounded-full text-xs font-bold text-gray-900 shadow-xs transition-all group"
            title="Click to change land size (acreage)"
          >
            <MapPin className="w-3.5 h-3.5 text-flux-purple" />
            <span>
              {currentField.name}: <strong className="text-farm-900 font-black">{currentField.area} acres</strong> ({currentField.crop})
            </span>
            <Edit3 className="w-3 h-3 text-gray-400 group-hover:text-flux-sidebar transition-colors" />
          </button>
        )}

        {/* Search Input Bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search costs..."
            className="pl-10 pr-4 py-2 bg-white rounded-full border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-flux-lime w-40 sm:w-56 shadow-xs"
          />
        </div>

        {/* Season / Date Pill Dropdown */}
        <div className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-800 shadow-xs">
          <Calendar className="w-3.5 h-3.5 text-gray-400" />
          <select
            value={seasonType}
            onChange={(e) => onSeasonChange(e.target.value)}
            className="bg-transparent font-bold focus:outline-none cursor-pointer"
          >
            <option value="KHARIF">Kharif {seasonYear}</option>
            <option value="RABI">Rabi {seasonYear}</option>
            <option value="ZAID">Zaid {seasonYear}</option>
          </select>
        </div>

        {/* Notification Bell Badge */}
        <div className="relative p-2.5 bg-white border border-gray-200 rounded-full shadow-xs text-gray-600">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-flux-lime text-flux-sidebar text-[9px] font-black flex items-center justify-center border border-white">
            2
          </span>
        </div>
      </div>
    </header>
  );
}
