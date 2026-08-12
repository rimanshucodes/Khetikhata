import { calculateLinearRegression } from "../regression";
import { forecastCategorySpending } from "../forecasting";
import { detectTransactionAnomaly } from "../anomalies";
import { calculateFinancialHealth } from "../financialHealth";
import { generateInsights } from "../insights";

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ TEST FAILED: ${message}`);
    process.exit(1);
  } else {
    console.log(`✓ PASS: ${message}`);
  }
}

export function runTests() {
  console.log("\n🧪 Running KhetKhata Analytics Engine Unit Tests...\n");

  // 1. Regression Test - 2 Points
  const reg2 = calculateLinearRegression([
    { x: 2023, y: 14000 },
    { x: 2024, y: 16000 },
  ]);
  assert(reg2.slope === 2000, "Regression slope for 2 points should be 2000");
  assert(reg2.predict(2025) === 18000, "Regression prediction for 2025 should be 18000");

  // 2. Regression Test - 3 Points
  const reg3 = calculateLinearRegression([
    { x: 2023, y: 10000 },
    { x: 2024, y: 15000 },
    { x: 2025, y: 20000 },
  ]);
  assert(reg3.slope === 5000, "Regression slope for 3 points should be 5000");
  assert(reg3.r2 > 0.99, "R^2 for linear series should be ~1.0");
  assert(reg3.predict(2026) === 25000, "Prediction for 2026 should be 25000");

  // 3. Regression Test - Constant Y
  const regConst = calculateLinearRegression([
    { x: 2023, y: 10000 },
    { x: 2024, y: 10000 },
  ]);
  assert(regConst.slope === 0, "Constant Y should yield 0 slope");
  assert(regConst.predict(2025) === 10000, "Constant Y should predict constant value");

  // 4. Forecasting Test - Strict Season Matching
  const forecastData = [
    { seasonYear: 2023, seasonType: "KHARIF", crop: "Rice", amount: 14000, area: 2.0 },
    { seasonYear: 2024, seasonType: "KHARIF", crop: "Rice", amount: 15000, area: 2.1 },
    { seasonYear: 2024, seasonType: "RABI", crop: "Wheat", amount: 9000, area: 1.5 },
  ];
  const fc = forecastCategorySpending("FERTILIZER", "Rice", "KHARIF", 2025, forecastData, 2.1);
  assert(fc.historicalObservationsCount === 2, "Should only filter Kharif Rice data");
  assert(fc.predictedSpend === 16000, "Forecast for 2025 should be 16000");

  // 5. Anomaly Detection Test - Spike
  const history = [
    { id: "1", category: "FERTILIZER", amount: 5000, crop: "Rice", seasonType: "KHARIF", seasonYear: 2023, date: new Date() },
    { id: "2", category: "FERTILIZER", amount: 5200, crop: "Rice", seasonType: "KHARIF", seasonYear: 2024, date: new Date() },
  ];
  const spikeTx = {
    id: "3",
    category: "FERTILIZER",
    amount: 18500,
    crop: "Rice",
    seasonType: "KHARIF",
    seasonYear: 2025,
    date: new Date(),
  };
  const anomalyRes = detectTransactionAnomaly(spikeTx, [...history, spikeTx], 2.1);
  assert(anomalyRes.isUnusual === true, "Spike transaction should be flagged as unusual");
  assert(anomalyRes.severity === "High", "Spike transaction should have High severity");

  // 6. Financial Health Score Test
  const health = calculateFinancialHealth(10857, 7238, 0.19, 1, 0.46, 0.25);
  assert(health.score >= 0 && health.score <= 100, "Health score must be within [0, 100]");

  // 7. Actionable Insight Generation Test
  const insights = generateInsights(
    [fc],
    [{ category: "FERTILIZER", costPerAcre: 10857, prevCostPerAcre: 7238, changePct: 50, currentTotal: 22800 }],
    [{ category: "FERTILIZER", amount: 18000 }],
    2.1
  );
  assert(insights.length > 0, "Should generate recommendations");
  assert(insights[0].category === "FERTILIZER", "Fertilizer spike insight should be top ranked");

  console.log("\n🎉 All 7 Analytics Unit Tests Passed Successfully!\n");
}

if (require.main === module) {
  runTests();
}
