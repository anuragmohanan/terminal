import { Bond, Rating } from "@/types";
import { interpolateGSec } from "@/lib/data/g-sec-curve";

// Typical observed credit spread (in %) over G-Sec for each rating bucket
const TYPICAL_SPREAD: Record<Rating, number> = {
  AAA: 0.7,
  "AA+": 1.2,
  AA: 1.8,
  "AA-": 2.5,
  "A+": 3.3,
  A: 4.4,
  "A-": 5.2,
  "BBB+": 6.5,
  BBB: 7.8,
  "BBB-": 9.5,
  "BB+": 11.5,
  BB: 13.5,
};

export function calculateCreditSpread(bond: Bond): number {
  const gSec = interpolateGSec(bond.tenureMonths);
  return bond.ytm - gSec;
}

export function expectedSpreadForRating(
  rating: Rating,
  tenureMonths: number,
): number {
  const base = TYPICAL_SPREAD[rating] ?? 4.0;
  // Spread widens slightly with tenure
  const tenureAdj = (tenureMonths / 60) * 0.25;
  return base + tenureAdj;
}

export type SpreadValuation = "CHEAP" | "FAIR" | "EXPENSIVE";

export function spreadValuation(bond: Bond): SpreadValuation {
  const actual = calculateCreditSpread(bond);
  const expected = expectedSpreadForRating(bond.rating, bond.tenureMonths);
  if (actual > expected * 1.15) return "CHEAP";
  if (actual < expected * 0.85) return "EXPENSIVE";
  return "FAIR";
}
