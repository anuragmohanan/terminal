import { Bond, Verdict } from "@/types";
import { calculateFairValue } from "./fair-value";
import { riskAdjustedYield } from "./risk-adjusted-return";
import { fdEquivalentRate } from "./fd-equivalence";
import { calculateCreditSpread, spreadValuation } from "./credit-spread";

export interface VerdictResult {
  rating: Verdict;
  score: number;
  reasoning: string[];
}

export function computeVerdict(bond: Bond): VerdictResult {
  const fv = calculateFairValue(bond);
  const fd = fdEquivalentRate(bond);
  const sv = spreadValuation(bond);
  let score = 50;
  const reasoning: string[] = [];

  if (fv.verdict === "UNDERVALUED") {
    score += 15;
    reasoning.push(
      `Trading ${Math.abs(fv.premiumDiscount).toFixed(2)}% below fair value (fair ₹${fv.fairPrice.toFixed(2)} vs ₹${fv.currentPrice.toFixed(2)})`,
    );
  } else if (fv.verdict === "OVERVALUED") {
    score -= 15;
    reasoning.push(
      `Trading ${fv.premiumDiscount.toFixed(2)}% above fair value`,
    );
  } else {
    reasoning.push(`Priced near fair value`);
  }

  if (sv === "CHEAP") {
    score += 12;
    reasoning.push(
      `Credit spread of ${calculateCreditSpread(bond).toFixed(2)}% over G-Sec is wider than typical for ${bond.rating}`,
    );
  } else if (sv === "EXPENSIVE") {
    score -= 12;
    reasoning.push(`Credit spread is tighter than typical for ${bond.rating}`);
  }

  if (fd.fdAdvantage < -100) {
    score += 18;
    reasoning.push(
      `Outperforms best DICGC FD (${fd.bestFDBank} @ ${fd.bestAvailableFDRate.toFixed(2)}%) by ${Math.round(-fd.fdAdvantage)} bps risk-adjusted`,
    );
  } else if (fd.fdAdvantage > 100) {
    score -= 18;
    reasoning.push(
      `FD (${fd.bestFDBank} @ ${fd.bestAvailableFDRate.toFixed(2)}%) beats this bond by ${Math.round(fd.fdAdvantage)} bps risk-adjusted`,
    );
  } else {
    reasoning.push(
      `Roughly comparable to best DICGC FD (${fd.bestFDBank} @ ${fd.bestAvailableFDRate.toFixed(2)}%) on risk-adjusted basis`,
    );
  }

  if (bond.liquidityScore >= 4) {
    score += 3;
    reasoning.push(`High secondary-market liquidity (${bond.liquidityScore}/5)`);
  } else if (bond.liquidityScore <= 2) {
    score -= 5;
    reasoning.push(`Low liquidity (${bond.liquidityScore}/5) — exit at par not guaranteed`);
  }

  if (bond.secured) {
    score += 3;
    reasoning.push(`Secured — higher recovery in event of default`);
  } else {
    score -= 2;
    reasoning.push(`Unsecured — full loss-given-default exposure`);
  }

  if (bond.callable) {
    score -= 3;
    reasoning.push(`Callable — issuer can refinance if rates fall`);
  }

  score = Math.max(0, Math.min(100, score));
  const rating: Verdict =
    score >= 75 ? "BUY" : score >= 60 ? "ACCUMULATE" : score >= 40 ? "HOLD" : "AVOID";
  return { rating, score, reasoning };
}
