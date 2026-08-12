export interface FinancialHealthBreakdown {
  score: number; // 0-100
  previousScore: number;
  change: number;
  subScores: {
    budgetAdherence: number;
    costEfficiency: number;
    anomalyControl: number;
    spendingStability: number;
    categoryBalance: number;
  };
  primaryDriver: string;
  explanation: string;
}

export function calculateFinancialHealth(
  currentSeasonCostPerAcre: number,
  previousSeasonCostPerAcre: number,
  budgetOverspendRatio: number, // e.g. 0.15 means 15% over budget, -0.1 means under budget
  anomalyCount: number,
  categoryMaxShare: number, // 0-1 (e.g. 0.46 = 46% spend in one category)
  spendingVariance: number // Coefficient of variation or deviation %
): FinancialHealthBreakdown {
  // 1. Budget Adherence (25% weight)
  // 100 if under budget, drops as overspend increases
  let budgetScore = 100;
  if (budgetOverspendRatio > 0) {
    budgetScore = Math.max(20, Math.round(100 - budgetOverspendRatio * 150));
  } else {
    budgetScore = 95;
  }

  // 2. Cost Efficiency Trend (25% weight)
  // Compares current cost/acre vs previous season cost/acre
  let costEfficiencyScore = 80;
  if (previousSeasonCostPerAcre > 0) {
    const costChangePct = ((currentSeasonCostPerAcre - previousSeasonCostPerAcre) / previousSeasonCostPerAcre) * 100;
    if (costChangePct <= 0) {
      costEfficiencyScore = 95;
    } else if (costChangePct <= 5) {
      costEfficiencyScore = 85;
    } else {
      costEfficiencyScore = Math.max(20, Math.round(85 - (costChangePct - 5) * 3));
    }
  }

  // 3. Anomaly Control (20% weight)
  let anomalyControlScore = 100;
  if (anomalyCount === 1) anomalyControlScore = 75;
  else if (anomalyCount === 2) anomalyControlScore = 50;
  else if (anomalyCount >= 3) anomalyControlScore = 25;

  // 4. Spending Stability (15% weight)
  let stabilityScore = 90;
  if (spendingVariance > 0.3) {
    stabilityScore = Math.max(30, Math.round(90 - (spendingVariance - 0.3) * 100));
  }

  // 5. Category Concentration (15% weight)
  // Ideal concentration is spread out (max share < 40%)
  let categoryScore = 85;
  if (categoryMaxShare > 0.5) {
    categoryScore = Math.max(30, Math.round(85 - (categoryMaxShare - 0.5) * 100));
  }

  // Composite Weighted Score
  const totalScore = Math.round(
    budgetScore * 0.25 +
    costEfficiencyScore * 0.25 +
    anomalyControlScore * 0.20 +
    stabilityScore * 0.15 +
    categoryScore * 0.15
  );

  const finalScore = Math.min(100, Math.max(0, totalScore));
  const previousScore = 86; // Benchmark previous Kharif score
  const change = finalScore - previousScore;

  // Identify lowest sub-score to explain
  const subScores = {
    budgetAdherence: budgetScore,
    costEfficiency: costEfficiencyScore,
    anomalyControl: anomalyControlScore,
    spendingStability: stabilityScore,
    categoryBalance: categoryScore,
  };

  let primaryDriver = "Fertilizer cost per acre increased significantly (+15%)";
  let explanation = `Your score dropped mainly because fertilizer cost/acre increased 15% without a corresponding increase in cultivated area.`;

  if (costEfficiencyScore < budgetScore && costEfficiencyScore < anomalyControlScore) {
    primaryDriver = "Cost Efficiency Trend";
    explanation = `Your score dropped mainly because input cost per acre increased faster than cultivated land growth.`;
  } else if (budgetScore < 70) {
    primaryDriver = "Budget Risk";
    explanation = `Your score dropped primarily due to predicted spending exceeding your target seasonal budget.`;
  } else if (anomalyControlScore < 70) {
    primaryDriver = "Unusual Expense Flag";
    explanation = `Your score dropped due to high-value unusual transaction spikes detected in fertilizer inputs.`;
  }

  return {
    score: finalScore,
    previousScore,
    change,
    subScores,
    primaryDriver,
    explanation,
  };
}
