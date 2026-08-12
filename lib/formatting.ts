export function formatRupee(amount: number, compact: boolean = false): string {
  if (isNaN(amount) || amount === null || amount === undefined) {
    return "₹0";
  }

  if (compact && Math.abs(amount) >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && Math.abs(amount) >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}k`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercent(value: number, includeSign: boolean = true): string {
  if (isNaN(value) || value === null || value === undefined) {
    return "0%";
  }

  const rounded = Math.round(value * 10) / 10;
  if (includeSign && rounded > 0) {
    return `+${rounded}%`;
  }
  return `${rounded}%`;
}

export function getCategoryLabel(category: string): string {
  const map: Record<string, string> = {
    SEEDS: "Seeds",
    FERTILIZER: "Fertilizer",
    LABOR: "Labor",
    EQUIPMENT: "Equipment",
    PESTICIDE: "Pesticide",
    IRRIGATION: "Irrigation",
    TRANSPORT: "Transport",
    OTHER: "Other",
  };
  return map[category] || category;
}

export function getSeasonLabel(seasonType: string, seasonYear?: number): string {
  const seasonMap: Record<string, string> = {
    KHARIF: "Kharif",
    RABI: "Rabi",
    ZAID: "Zaid",
  };
  const label = seasonMap[seasonType] || seasonType;
  return seasonYear ? `${label} ${seasonYear}` : label;
}
