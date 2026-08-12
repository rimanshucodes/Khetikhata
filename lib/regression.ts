export interface Point {
  x: number;
  y: number;
}

export interface RegressionResult {
  slope: number;
  intercept: number;
  r2: number;
  meanError: number;
  predict: (x: number) => number;
}

/**
 * Hand-written least-squares linear regression model.
 * Does not rely on external statistical/ML packages.
 */
export function calculateLinearRegression(points: Point[]): RegressionResult {
  const n = points.length;

  if (n < 2) {
    const defaultY = n === 1 ? Math.max(0, points[0].y) : 0;
    return {
      slope: 0,
      intercept: defaultY,
      r2: 0,
      meanError: 0,
      predict: () => defaultY,
    };
  }

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;
  let sumY2 = 0;

  for (const p of points) {
    sumX += p.x;
    sumY += p.y;
    sumXY += p.x * p.y;
    sumX2 += p.x * p.x;
    sumY2 += p.y * p.y;
  }

  const denominator = n * sumX2 - sumX * sumX;

  if (Math.abs(denominator) < 1e-9) {
    const avgY = Math.max(0, sumY / n);
    return {
      slope: 0,
      intercept: avgY,
      r2: 0,
      meanError: 0,
      predict: () => avgY,
    };
  }

  const slope = (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;

  // Calculate R^2 (Coefficient of Determination)
  const meanY = sumY / n;
  let totalSS = 0; // Total sum of squares
  let residualSS = 0; // Residual sum of squares
  let sumAbsoluteError = 0;

  for (const p of points) {
    const predictedY = slope * p.x + intercept;
    const clampedPredicted = Math.max(0, predictedY);
    const residual = p.y - clampedPredicted;

    totalSS += Math.pow(p.y - meanY, 2);
    residualSS += Math.pow(residual, 2);
    sumAbsoluteError += Math.abs(residual);
  }

  let r2 = 0;
  if (Math.abs(totalSS) < 1e-9) {
    r2 = 1.0; // All Y values are identical
  } else {
    r2 = Math.max(0, Math.min(1, 1 - residualSS / totalSS));
  }

  const meanError = sumAbsoluteError / n;

  const predict = (targetX: number): number => {
    const rawVal = slope * targetX + intercept;
    return Math.max(0, Math.round(rawVal));
  };

  return {
    slope,
    intercept,
    r2,
    meanError,
    predict,
  };
}
