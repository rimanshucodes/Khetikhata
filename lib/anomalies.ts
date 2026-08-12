import { formatRupee, formatPercent, getCategoryLabel } from "./formatting";

export interface TransactionForAnomaly {
  id: string;
  fieldId?: string | null;
  type?: string;
  category: string;
  amount: number;
  crop: string;
  seasonType: string;
  seasonYear: number;
  date: Date;
  note?: string | null;
  fieldArea?: number;
}

export interface AnomalyResult {
  transactionId: string;
  score: number; // 0-100
  severity: "Normal" | "Watch" | "High";
  isUnusual: boolean;
  categoryLabel: string;
  amount: number;
  reasons: string[];
  explanation: string;
}

export function detectTransactionAnomaly(
  tx: TransactionForAnomaly,
  categoryHistory: TransactionForAnomaly[],
  fieldArea: number = 2.1
): AnomalyResult {
  const reasons: string[] = [];
  let score = 0;

  const otherTxs = categoryHistory.filter((t) => t.id !== tx.id);
  if (otherTxs.length === 0) {
    return {
      transactionId: tx.id,
      score: 0,
      severity: "Normal",
      isUnusual: false,
      categoryLabel: getCategoryLabel(tx.category),
      amount: tx.amount,
      reasons: [],
      explanation: "Standard transaction (insufficient historical comparative entries).",
    };
  }

  // Signal 1: Category Mean & Median comparison
  const amounts = otherTxs.map((t) => t.amount).sort((a, b) => a - b);
  const sum = amounts.reduce((acc, v) => acc + v, 0);
  const mean = sum / amounts.length;
  const median = amounts[Math.floor(amounts.length / 2)];

  const pctOverMedian = ((tx.amount - median) / median) * 100;
  if (pctOverMedian > 30) {
    score += Math.min(45, Math.round(pctOverMedian * 0.8));
    reasons.push(`${formatPercent(pctOverMedian, false)} above your typical ${getCategoryLabel(tx.category).toLowerCase()} purchase`);
  }

  // Signal 2: Max Historical Transaction
  const maxPrevious = Math.max(...amounts);
  if (tx.amount > maxPrevious) {
    const pctOverMax = ((tx.amount - maxPrevious) / maxPrevious) * 100;
    score += Math.min(30, Math.round(pctOverMax * 0.5) + 15);
    reasons.push(`Highest single ${getCategoryLabel(tx.category).toLowerCase()} expense recorded for this field`);
  }

  // Signal 3: Cost per acre check
  const currentCostPerAcre = tx.amount / fieldArea;
  const avgHistCostPerAcre = mean / fieldArea;
  const costPerAcreDevPct = ((currentCostPerAcre - avgHistCostPerAcre) / avgHistCostPerAcre) * 100;
  if (costPerAcreDevPct > 25) {
    score += 20;
    reasons.push(`${formatPercent(costPerAcreDevPct, false)} above your historical average cost/acre for this category`);
  }

  score = Math.min(100, Math.max(0, score));

  let severity: "Normal" | "Watch" | "High" = "Normal";
  if (score >= 65) severity = "High";
  else if (score >= 40) severity = "Watch";

  const isUnusual = severity !== "Normal";

  const explanation = isUnusual
    ? `Unusual spending detected in ${getCategoryLabel(tx.category)} (${formatRupee(tx.amount)}):\n• ` + reasons.join("\n• ")
    : `Standard expense within normal historical bounds.`;

  return {
    transactionId: tx.id,
    score,
    severity,
    isUnusual,
    categoryLabel: getCategoryLabel(tx.category),
    amount: tx.amount,
    reasons,
    explanation,
  };
}
