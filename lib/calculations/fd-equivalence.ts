import { Bond } from "@/types";
import { riskAdjustedYield } from "./risk-adjusted-return";
import { getBestFDForTenure } from "@/lib/data/fd-rates";

export interface FDEquivalence {
  bondYTM: number;
  riskAdjustedYTM: number;
  equivalentFDRate: number;
  bestAvailableFDRate: number;
  bestFDBank: string;
  fdAdvantage: number; // bps; positive means FD wins
  recommendation: string;
}

export function fdEquivalentRate(bond: Bond): FDEquivalence {
  const ra = riskAdjustedYield(bond);
  const fd = getBestFDForTenure(bond.tenureMonths);
  const fdAdvantage = (fd.rate - ra.riskAdjustedYTM) * 100; // bps
  let recommendation: string;
  if (fdAdvantage > 100) {
    recommendation = `FD beats this bond by ${Math.round(fdAdvantage)} bps risk-adjusted. Take the FD — it carries DICGC cover and matches or exceeds the bond's expected return.`;
  } else if (fdAdvantage > 0) {
    recommendation = `FD and bond are roughly comparable risk-adjusted (${Math.round(fdAdvantage)} bps in FD's favour). FD has DICGC protection — slight preference.`;
  } else if (fdAdvantage > -100) {
    recommendation = `Bond outperforms the best FD by ${Math.round(-fdAdvantage)} bps risk-adjusted. Marginal advantage — weigh liquidity and conviction in the issuer.`;
  } else {
    recommendation = `Bond meaningfully outperforms FD by ${Math.round(-fdAdvantage)} bps risk-adjusted. Worth the credit exposure if you accept the issuer.`;
  }
  return {
    bondYTM: bond.ytm,
    riskAdjustedYTM: ra.riskAdjustedYTM,
    equivalentFDRate: ra.riskAdjustedYTM,
    bestAvailableFDRate: fd.rate,
    bestFDBank: fd.bank,
    fdAdvantage,
    recommendation,
  };
}
