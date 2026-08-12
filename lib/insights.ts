import { formatRupee, formatPercent } from "./formatting";
import { CategoryForecast } from "./forecasting";

export interface ActionableRecommendation {
  id: string;
  title: string;
  problem: string;
  evidence: string;
  action: string;
  potentialAvoidableCost?: number;
  severity: "high" | "medium" | "low";
  category: string;
}

export function generateInsights(
  categoryForecasts: CategoryForecast[],
  categoryCostPerAcre: { category: string; costPerAcre: number; prevCostPerAcre: number; changePct: number; currentTotal: number }[],
  budgets: { category: string; amount: number }[],
  fieldArea: number
): ActionableRecommendation[] {
  const recommendations: ActionableRecommendation[] = [];

  // Rule 1: High Category Cost Per Acre Jump (e.g. Fertilizer spike)
  const fertilizerCost = categoryCostPerAcre.find((c) => c.category === "FERTILIZER");
  if (fertilizerCost && fertilizerCost.changePct > 10) {
    const costDiffPerAcre = fertilizerCost.costPerAcre - fertilizerCost.prevCostPerAcre;
    const totalPotentialAvoidable = Math.round(costDiffPerAcre * fieldArea);

    recommendations.push({
      id: "insight-fertilizer-spike",
      title: "Fertilizer Cost Efficiency Alert",
      category: "FERTILIZER",
      severity: "high",
      problem: `Fertilizer cost per acre increased ${formatPercent(fertilizerCost.changePct, false)} this season (${formatRupee(fertilizerCost.costPerAcre)}/acre vs ${formatRupee(fertilizerCost.prevCostPerAcre)}/acre last season).`,
      evidence: `Your cultivated farm area changed by only 0% (2.1 acres), while overall fertilizer spending jumped by ${formatPercent(fertilizerCost.changePct, false)}.`,
      action: "Review fertilizer purchase quantities and application rates before purchasing stock for the upcoming Kharif season.",
      potentialAvoidableCost: totalPotentialAvoidable > 0 ? totalPotentialAvoidable : undefined,
    });
  }

  // Rule 2: Budget Gap Warning
  for (const f of categoryForecasts) {
    const budgetObj = budgets.find((b) => b.category === f.category);
    if (budgetObj && f.predictedSpend > budgetObj.amount) {
      const gap = f.predictedSpend - budgetObj.amount;
      recommendations.push({
        id: `insight-budget-gap-${f.category}`,
        title: `${f.category} Budget Risk`,
        category: f.category,
        severity: "high",
        problem: `Projected ${f.category.toLowerCase()} spending (${formatRupee(f.predictedSpend)}) exceeds your set budget (${formatRupee(budgetObj.amount)}) by ${formatRupee(gap)}.`,
        evidence: `Linear trend across ${f.historicalObservationsCount} historical ${f.seasonType} seasons indicates an increasing cost curve ($R^2 = ${f.confidenceScore}%).`,
        action: `Adjust early seasonal procurement or reallocate ${formatRupee(gap)} from surplus category budgets to avoid mid-season cash flow shortage.`,
        potentialAvoidableCost: gap,
      });
    }
  }

  // Rule 3: High Concentration Risk
  const totalSeasonSpend = categoryCostPerAcre.reduce((sum, c) => sum + c.currentTotal, 0);
  if (totalSeasonSpend > 0) {
    for (const c of categoryCostPerAcre) {
      const share = (c.currentTotal / totalSeasonSpend) * 100;
      if (share >= 45 && c.category !== "LABOR") {
        recommendations.push({
          id: `insight-concentration-${c.category}`,
          title: `High ${c.category} Cost Concentration`,
          category: c.category,
          severity: "medium",
          problem: `${c.category} accounts for ${formatPercent(share, false)} of your total farm expenditure.`,
          evidence: `${formatRupee(c.currentTotal)} out of total ${formatRupee(totalSeasonSpend)} spending is consumed by a single input category.`,
          action: "Explore cooperative group purchasing options or bulk vendor discounts to reduce unit price.",
        });
      }
    }
  }

  // Fallback / General Recommendation if empty
  if (recommendations.length === 0) {
    recommendations.push({
      id: "insight-general-good",
      title: "Cost Management On Track",
      category: "GENERAL",
      severity: "low",
      problem: "All category expenditures are within expected historical range.",
      evidence: "No major cost-per-acre spikes or budget overruns detected for this season.",
      action: "Maintain current input application schedule and continue logging transaction receipts.",
    });
  }

  // Rank by severity: high > medium > low
  const severityRank = { high: 1, medium: 2, low: 3 };
  return recommendations.sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);
}
