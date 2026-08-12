import { calculateLinearRegression, Point } from "./regression";
import { formatRupee } from "./formatting";

export interface HistoricalSeasonPoint {
  seasonYear: number;
  seasonType: string;
  crop: string;
  amount: number;
  area: number;
}

export interface CategoryForecast {
  category: string;
  crop: string;
  seasonType: string;
  targetYear: number;
  predictedSpend: number;
  planningRangeLower: number;
  planningRangeUpper: number;
  trendStrength: "Strong" | "Moderate" | "Weak";
  dataSupport: "Insufficient" | "Limited" | "Moderate" | "Stronger";
  confidenceScore: number; // 0-100
  historicalObservationsCount: number;
  trendDirection: "Increasing" | "Stable" | "Decreasing";
  historicalPoints: { year: number; amount: number; costPerAcre: number }[];
  explanation: string;
}

export function forecastCategorySpending(
  category: string,
  crop: string,
  seasonType: string,
  targetYear: number,
  historicalData: HistoricalSeasonPoint[],
  currentFieldArea: number
): CategoryForecast {
  // Filter for matching Crop & Season Type strictly!
  const filtered = historicalData.filter(
    (d) =>
      d.crop.toLowerCase() === crop.toLowerCase() &&
      d.seasonType.toUpperCase() === seasonType.toUpperCase() &&
      d.seasonYear < targetYear
  );

  // Group by seasonYear to sum amounts if multiple transactions exist in the same season
  const yearMap = new Map<number, { totalAmount: number; totalArea: number }>();
  for (const item of filtered) {
    const existing = yearMap.get(item.seasonYear) || { totalAmount: 0, totalArea: item.area || currentFieldArea };
    yearMap.set(item.seasonYear, {
      totalAmount: existing.totalAmount + item.amount,
      totalArea: item.area || existing.totalArea,
    });
  }

  const sortedYears = Array.from(yearMap.keys()).sort((a, b) => a - b);
  const observationsCount = sortedYears.length;

  if (observationsCount < 2) {
    const singleVal = sortedYears.length === 1 ? yearMap.get(sortedYears[0])!.totalAmount : 0;
    return {
      category,
      crop,
      seasonType,
      targetYear,
      predictedSpend: singleVal,
      planningRangeLower: singleVal,
      planningRangeUpper: singleVal,
      trendStrength: "Weak",
      dataSupport: "Insufficient",
      confidenceScore: 20,
      historicalObservationsCount: observationsCount,
      trendDirection: "Stable",
      historicalPoints: sortedYears.map((y) => ({
        year: y,
        amount: yearMap.get(y)!.totalAmount,
        costPerAcre: Math.round(yearMap.get(y)!.totalAmount / (yearMap.get(y)!.totalArea || 1)),
      })),
      explanation: `Insufficient historical ${seasonType} data for ${crop} to generate a reliable forecast. Add expenses from at least 2 comparable ${seasonType} seasons.`,
    };
  }

  // Build regression points (X: season index or year, Y: total amount)
  const points: Point[] = sortedYears.map((yr) => ({
    x: yr,
    y: yearMap.get(yr)!.totalAmount,
  }));

  const regResult = calculateLinearRegression(points);
  const rawPrediction = regResult.predict(targetYear);
  const predictedSpend = Math.max(0, Math.round(rawPrediction));

  // Determine trend strength based on R^2
  let trendStrength: "Strong" | "Moderate" | "Weak" = "Weak";
  if (regResult.r2 >= 0.75) trendStrength = "Strong";
  else if (regResult.r2 >= 0.50) trendStrength = "Moderate";

  // Determine data support based on observation count
  let dataSupport: "Insufficient" | "Limited" | "Moderate" | "Stronger" = "Limited";
  if (observationsCount >= 4) dataSupport = "Stronger";
  else if (observationsCount === 3) dataSupport = "Moderate";

  // Trend direction based on slope
  let trendDirection: "Increasing" | "Stable" | "Decreasing" = "Stable";
  if (regResult.slope > 300) trendDirection = "Increasing";
  else if (regResult.slope < -300) trendDirection = "Decreasing";

  // Planning range using mean residual error
  const margin = Math.max(Math.round(regResult.meanError), Math.round(predictedSpend * 0.08));
  const planningRangeLower = Math.max(0, predictedSpend - margin);
  const planningRangeUpper = predictedSpend + margin;

  // Composite confidence score (0-100)
  const r2Score = regResult.r2 * 50;
  const countScore = Math.min(50, observationsCount * 15);
  const confidenceScore = Math.min(95, Math.round(r2Score + countScore));

  const historySummary = sortedYears
    .map((y) => `${y}: ${formatRupee(yearMap.get(y)!.totalAmount)}`)
    .join(" → ");

  let explanation = `Based on ${observationsCount} historical ${seasonType} seasons (${historySummary}), `;
  if (trendDirection === "Increasing") {
    explanation += `spending has been rising by approximately ${formatRupee(Math.round(regResult.slope))} per season. FarmLedger estimates next ${seasonType} ${category.toLowerCase()} spending at ${formatRupee(predictedSpend)}.`;
  } else if (trendDirection === "Decreasing") {
    explanation += `spending has been decreasing. Next ${seasonType} ${category.toLowerCase()} estimate is ${formatRupee(predictedSpend)}.`;
  } else {
    explanation += `spending has remained relatively steady. Next ${seasonType} ${category.toLowerCase()} estimate is ${formatRupee(predictedSpend)}.`;
  }

  const historicalPoints = sortedYears.map((y) => {
    const item = yearMap.get(y)!;
    return {
      year: y,
      amount: item.totalAmount,
      costPerAcre: Math.round(item.totalAmount / (item.totalArea || 1)),
    };
  });

  return {
    category,
    crop,
    seasonType,
    targetYear,
    predictedSpend,
    planningRangeLower,
    planningRangeUpper,
    trendStrength,
    dataSupport,
    confidenceScore,
    historicalObservationsCount: observationsCount,
    trendDirection,
    historicalPoints,
    explanation,
  };
}
