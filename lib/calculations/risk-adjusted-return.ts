import { Bond } from "@/types";
import { interpolateDefaultProbability } from "@/lib/data/default-rates";
import { getBestFDForTenure } from "@/lib/data/fd-rates";

export interface RiskAdjusted {
  rawYTM: number;
  defaultProbability: number;
  expectedLoss: number; // annualized %
  riskAdjustedYTM: number;
  comparable: "FD" | "OUTPERFORM" | "UNDERPERFORM";
}

export function riskAdjustedYield(bond: Bond): RiskAdjusted {
  const tenureYears = bond.tenureMonths / 12;
  const dp = interpolateDefaultProbability(bond.rating, bond.tenureMonths);
  const lossGivenDefault = bond.secured ? 0.4 : 0.6;
  const expectedLossAnnualized = (dp * lossGivenDefault) / tenureYears;
  const riskAdjustedYTM = bond.ytm - expectedLossAnnualized;
  const bestFD = getBestFDForTenure(bond.tenureMonths).rate;
  const comparable =
    riskAdjustedYTM > bestFD + 0.5
      ? "OUTPERFORM"
      : riskAdjustedYTM < bestFD - 0.5
        ? "UNDERPERFORM"
        : "FD";
  return {
    rawYTM: bond.ytm,
    defaultProbability: dp,
    expectedLoss: expectedLossAnnualized,
    riskAdjustedYTM,
    comparable,
  };
}
