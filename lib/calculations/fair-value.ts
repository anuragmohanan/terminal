import { Bond } from "@/types";
import { interpolateGSec } from "@/lib/data/g-sec-curve";
import { expectedSpreadForRating } from "./credit-spread";
import { calculatePriceFromYTM } from "./ytm";

export interface FairValue {
  fairYTM: number;
  fairPrice: number;
  currentPrice: number;
  premiumDiscount: number;
  verdict: "UNDERVALUED" | "FAIR" | "OVERVALUED";
}

export function calculateFairValue(bond: Bond): FairValue {
  const gSec = interpolateGSec(bond.tenureMonths);
  const fairSpread = expectedSpreadForRating(bond.rating, bond.tenureMonths);
  const fairYTM = gSec + fairSpread;
  const fairPrice = calculatePriceFromYTM(
    fairYTM,
    bond.faceValue,
    bond.coupon,
    bond.tenureMonths,
    bond.paymentFrequency,
  );
  const premiumDiscount =
    ((bond.marketPrice - fairPrice) / fairPrice) * 100;
  let verdict: FairValue["verdict"];
  if (premiumDiscount < -1) verdict = "UNDERVALUED";
  else if (premiumDiscount > 1) verdict = "OVERVALUED";
  else verdict = "FAIR";
  return {
    fairYTM,
    fairPrice,
    currentPrice: bond.marketPrice,
    premiumDiscount,
    verdict,
  };
}
