import { PaymentFrequency } from "@/types";

function periodsPerYear(freq: PaymentFrequency): number {
  switch (freq) {
    case "MONTHLY":
      return 12;
    case "QUARTERLY":
      return 4;
    case "SEMI_ANNUAL":
      return 2;
    case "ANNUAL":
      return 1;
    case "CUMULATIVE":
      return 1;
  }
}

export function calculatePriceFromYTM(
  ytm: number,
  faceValue: number,
  coupon: number,
  tenureMonths: number,
  freq: PaymentFrequency,
): number {
  const n = periodsPerYear(freq);
  const periods = Math.max(1, Math.round((tenureMonths / 12) * n));
  const y = ytm / 100 / n;
  const c = (coupon / 100 / n) * faceValue;
  let pv = 0;
  if (freq === "CUMULATIVE") {
    // single bullet payout of face + compounded coupon
    const total = faceValue * Math.pow(1 + coupon / 100, tenureMonths / 12);
    return total / Math.pow(1 + ytm / 100, tenureMonths / 12);
  }
  for (let t = 1; t <= periods; t++) {
    pv += c / Math.pow(1 + y, t);
  }
  pv += faceValue / Math.pow(1 + y, periods);
  return pv;
}

export function calculateYTM(
  faceValue: number,
  marketPrice: number,
  coupon: number,
  tenureMonths: number,
  freq: PaymentFrequency,
): number {
  // Newton-Raphson
  let y = coupon; // initial guess
  for (let i = 0; i < 60; i++) {
    const price = calculatePriceFromYTM(y, faceValue, coupon, tenureMonths, freq);
    const eps = 0.001;
    const priceUp = calculatePriceFromYTM(
      y + eps,
      faceValue,
      coupon,
      tenureMonths,
      freq,
    );
    const derivative = (priceUp - price) / eps;
    if (Math.abs(derivative) < 1e-8) break;
    const diff = (price - marketPrice) / derivative;
    y = y - diff;
    if (Math.abs(diff) < 1e-6) break;
  }
  return y;
}
