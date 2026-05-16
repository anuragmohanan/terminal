import { DefaultRate, Rating } from "@/types";

export const DEFAULT_RATES: DefaultRate[] = [
  { rating: "AAA", oneYear: 0.0, threeYear: 0.03, fiveYear: 0.08 },
  { rating: "AA+", oneYear: 0.02, threeYear: 0.12, fiveYear: 0.28 },
  { rating: "AA", oneYear: 0.04, threeYear: 0.28, fiveYear: 0.62 },
  { rating: "AA-", oneYear: 0.08, threeYear: 0.52, fiveYear: 1.15 },
  { rating: "A+", oneYear: 0.18, threeYear: 1.1, fiveYear: 2.35 },
  { rating: "A", oneYear: 0.35, threeYear: 2.05, fiveYear: 4.2 },
  { rating: "A-", oneYear: 0.7, threeYear: 3.6, fiveYear: 6.85 },
  { rating: "BBB+", oneYear: 1.4, threeYear: 6.2, fiveYear: 11.5 },
  { rating: "BBB", oneYear: 2.85, threeYear: 10.5, fiveYear: 18.2 },
  { rating: "BBB-", oneYear: 5.2, threeYear: 16.4, fiveYear: 26.8 },
  { rating: "BB+", oneYear: 9.5, threeYear: 25.6, fiveYear: 38.2 },
  { rating: "BB", oneYear: 15.8, threeYear: 36.2, fiveYear: 48.5 },
];

export function getDefaultRate(rating: Rating): DefaultRate {
  return DEFAULT_RATES.find((r) => r.rating === rating) ?? DEFAULT_RATES[5];
}

export function interpolateDefaultProbability(
  rating: Rating,
  tenureMonths: number,
): number {
  const dr = getDefaultRate(rating);
  const years = tenureMonths / 12;
  if (years <= 1) return dr.oneYear * years;
  if (years <= 3)
    return dr.oneYear + (dr.threeYear - dr.oneYear) * ((years - 1) / 2);
  if (years <= 5)
    return dr.threeYear + (dr.fiveYear - dr.threeYear) * ((years - 3) / 2);
  return dr.fiveYear * (years / 5);
}
