import { GSecPoint } from "@/types";

export const G_SEC_CURVE: GSecPoint[] = [
  { tenureMonths: 3, yield: 6.45 },
  { tenureMonths: 6, yield: 6.55 },
  { tenureMonths: 12, yield: 6.7 },
  { tenureMonths: 24, yield: 6.85 },
  { tenureMonths: 36, yield: 6.95 },
  { tenureMonths: 60, yield: 7.05 },
  { tenureMonths: 84, yield: 7.1 },
  { tenureMonths: 120, yield: 7.15 },
];

export function interpolateGSec(months: number): number {
  if (months <= G_SEC_CURVE[0].tenureMonths) return G_SEC_CURVE[0].yield;
  if (months >= G_SEC_CURVE[G_SEC_CURVE.length - 1].tenureMonths)
    return G_SEC_CURVE[G_SEC_CURVE.length - 1].yield;
  for (let i = 0; i < G_SEC_CURVE.length - 1; i++) {
    const a = G_SEC_CURVE[i];
    const b = G_SEC_CURVE[i + 1];
    if (months >= a.tenureMonths && months <= b.tenureMonths) {
      const t = (months - a.tenureMonths) / (b.tenureMonths - a.tenureMonths);
      return a.yield + (b.yield - a.yield) * t;
    }
  }
  return G_SEC_CURVE[G_SEC_CURVE.length - 1].yield;
}
