import { FDRate } from "@/types";

export const FD_RATES: FDRate[] = [
  // PSU banks
  {
    bank: "State Bank of India",
    tier: "PSU",
    dicgcInsured: true,
    tenures: [
      { months: 6, rate: 5.75, seniorRate: 6.25 },
      { months: 12, rate: 6.8, seniorRate: 7.3 },
      { months: 18, rate: 7.0, seniorRate: 7.5 },
      { months: 24, rate: 7.0, seniorRate: 7.5 },
      { months: 36, rate: 6.75, seniorRate: 7.25 },
      { months: 60, rate: 6.5, seniorRate: 7.5 },
    ],
  },
  {
    bank: "Punjab National Bank",
    tier: "PSU",
    dicgcInsured: true,
    tenures: [
      { months: 6, rate: 6.0, seniorRate: 6.5 },
      { months: 12, rate: 6.8, seniorRate: 7.3 },
      { months: 18, rate: 7.05, seniorRate: 7.55 },
      { months: 24, rate: 6.85, seniorRate: 7.35 },
      { months: 36, rate: 7.0, seniorRate: 7.5 },
      { months: 60, rate: 6.5, seniorRate: 7.3 },
    ],
  },
  {
    bank: "Bank of Baroda",
    tier: "PSU",
    dicgcInsured: true,
    tenures: [
      { months: 6, rate: 5.75, seniorRate: 6.25 },
      { months: 12, rate: 6.85, seniorRate: 7.35 },
      { months: 24, rate: 7.15, seniorRate: 7.65 },
      { months: 36, rate: 7.15, seniorRate: 7.65 },
      { months: 60, rate: 6.5, seniorRate: 7.5 },
    ],
  },
  {
    bank: "Canara Bank",
    tier: "PSU",
    dicgcInsured: true,
    tenures: [
      { months: 6, rate: 6.15, seniorRate: 6.65 },
      { months: 12, rate: 6.85, seniorRate: 7.35 },
      { months: 24, rate: 6.85, seniorRate: 7.35 },
      { months: 36, rate: 6.8, seniorRate: 7.3 },
      { months: 60, rate: 6.7, seniorRate: 7.2 },
    ],
  },
  {
    bank: "Union Bank of India",
    tier: "PSU",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 6.8, seniorRate: 7.3 },
      { months: 24, rate: 6.6, seniorRate: 7.1 },
      { months: 36, rate: 6.7, seniorRate: 7.2 },
      { months: 60, rate: 6.5, seniorRate: 7.0 },
    ],
  },
  // Private banks
  {
    bank: "HDFC Bank",
    tier: "PVT",
    dicgcInsured: true,
    tenures: [
      { months: 6, rate: 5.75, seniorRate: 6.25 },
      { months: 12, rate: 6.6, seniorRate: 7.1 },
      { months: 18, rate: 7.25, seniorRate: 7.75 },
      { months: 24, rate: 7.0, seniorRate: 7.5 },
      { months: 36, rate: 7.0, seniorRate: 7.5 },
      { months: 60, rate: 7.0, seniorRate: 7.75 },
    ],
  },
  {
    bank: "ICICI Bank",
    tier: "PVT",
    dicgcInsured: true,
    tenures: [
      { months: 6, rate: 5.75, seniorRate: 6.25 },
      { months: 12, rate: 6.7, seniorRate: 7.2 },
      { months: 24, rate: 7.25, seniorRate: 7.8 },
      { months: 36, rate: 7.0, seniorRate: 7.5 },
      { months: 60, rate: 7.0, seniorRate: 7.5 },
    ],
  },
  {
    bank: "Axis Bank",
    tier: "PVT",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 6.7, seniorRate: 7.2 },
      { months: 18, rate: 7.2, seniorRate: 7.7 },
      { months: 24, rate: 7.1, seniorRate: 7.6 },
      { months: 36, rate: 7.1, seniorRate: 7.6 },
      { months: 60, rate: 7.0, seniorRate: 7.75 },
    ],
  },
  {
    bank: "Kotak Mahindra Bank",
    tier: "PVT",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 7.1, seniorRate: 7.6 },
      { months: 24, rate: 7.15, seniorRate: 7.65 },
      { months: 36, rate: 7.0, seniorRate: 7.5 },
      { months: 60, rate: 6.2, seniorRate: 6.7 },
    ],
  },
  {
    bank: "IndusInd Bank",
    tier: "PVT",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 7.75, seniorRate: 8.25 },
      { months: 18, rate: 7.99, seniorRate: 8.49 },
      { months: 24, rate: 7.25, seniorRate: 7.75 },
      { months: 36, rate: 7.25, seniorRate: 7.75 },
      { months: 60, rate: 7.0, seniorRate: 7.5 },
    ],
  },
  {
    bank: "IDFC First Bank",
    tier: "PVT",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 6.5, seniorRate: 7.0 },
      { months: 18, rate: 7.75, seniorRate: 8.25 },
      { months: 24, rate: 7.5, seniorRate: 8.0 },
      { months: 36, rate: 7.25, seniorRate: 7.75 },
      { months: 60, rate: 7.0, seniorRate: 7.5 },
    ],
  },
  {
    bank: "Yes Bank",
    tier: "PVT",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 7.25, seniorRate: 7.75 },
      { months: 24, rate: 7.25, seniorRate: 7.75 },
      { months: 36, rate: 7.25, seniorRate: 8.0 },
      { months: 60, rate: 7.25, seniorRate: 8.0 },
    ],
  },
  // Small Finance Banks
  {
    bank: "AU Small Finance Bank",
    tier: "SFB",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 7.25, seniorRate: 7.75 },
      { months: 18, rate: 8.0, seniorRate: 8.5 },
      { months: 24, rate: 8.0, seniorRate: 8.5 },
      { months: 36, rate: 7.75, seniorRate: 8.25 },
      { months: 60, rate: 7.25, seniorRate: 7.75 },
    ],
  },
  {
    bank: "Equitas Small Finance Bank",
    tier: "SFB",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 8.2, seniorRate: 8.7 },
      { months: 18, rate: 8.5, seniorRate: 9.0 },
      { months: 24, rate: 8.5, seniorRate: 9.0 },
      { months: 36, rate: 8.0, seniorRate: 8.5 },
      { months: 60, rate: 7.25, seniorRate: 7.75 },
    ],
  },
  {
    bank: "Ujjivan Small Finance Bank",
    tier: "SFB",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 8.25, seniorRate: 8.75 },
      { months: 24, rate: 8.5, seniorRate: 9.0 },
      { months: 36, rate: 7.2, seniorRate: 7.7 },
      { months: 60, rate: 7.2, seniorRate: 7.7 },
    ],
  },
  {
    bank: "Suryoday Small Finance Bank",
    tier: "SFB",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 8.25, seniorRate: 8.75 },
      { months: 18, rate: 8.6, seniorRate: 9.1 },
      { months: 24, rate: 8.6, seniorRate: 9.1 },
      { months: 36, rate: 8.6, seniorRate: 9.1 },
      { months: 60, rate: 8.25, seniorRate: 8.75 },
    ],
  },
  {
    bank: "Jana Small Finance Bank",
    tier: "SFB",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 8.25, seniorRate: 8.75 },
      { months: 18, rate: 8.0, seniorRate: 8.5 },
      { months: 24, rate: 7.75, seniorRate: 8.25 },
      { months: 36, rate: 7.5, seniorRate: 8.0 },
      { months: 60, rate: 7.25, seniorRate: 7.75 },
    ],
  },
  {
    bank: "Utkarsh Small Finance Bank",
    tier: "SFB",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 8.0, seniorRate: 8.5 },
      { months: 24, rate: 8.5, seniorRate: 9.1 },
      { months: 36, rate: 8.25, seniorRate: 8.75 },
      { months: 60, rate: 7.75, seniorRate: 8.25 },
    ],
  },
  {
    bank: "Unity Small Finance Bank",
    tier: "SFB",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 7.85, seniorRate: 8.35 },
      { months: 24, rate: 8.15, seniorRate: 8.65 },
      { months: 36, rate: 8.65, seniorRate: 9.15 },
      { months: 60, rate: 8.15, seniorRate: 8.65 },
    ],
  },
  {
    bank: "ESAF Small Finance Bank",
    tier: "SFB",
    dicgcInsured: true,
    tenures: [
      { months: 12, rate: 6.0, seniorRate: 6.5 },
      { months: 24, rate: 8.25, seniorRate: 8.75 },
      { months: 36, rate: 6.75, seniorRate: 7.25 },
      { months: 60, rate: 6.25, seniorRate: 6.75 },
    ],
  },
  // NBFCs (no DICGC)
  {
    bank: "Bajaj Finance",
    tier: "NBFC",
    dicgcInsured: false,
    notes: "AAA-rated NBFC FD, no DICGC cover",
    tenures: [
      { months: 12, rate: 7.4, seniorRate: 7.65 },
      { months: 24, rate: 7.8, seniorRate: 8.05 },
      { months: 36, rate: 8.1, seniorRate: 8.35 },
      { months: 60, rate: 8.1, seniorRate: 8.35 },
    ],
  },
  {
    bank: "Mahindra Finance",
    tier: "NBFC",
    dicgcInsured: false,
    tenures: [
      { months: 12, rate: 7.5, seniorRate: 7.75 },
      { months: 24, rate: 8.05, seniorRate: 8.3 },
      { months: 36, rate: 8.1, seniorRate: 8.35 },
      { months: 60, rate: 8.1, seniorRate: 8.35 },
    ],
  },
  {
    bank: "Shriram Finance",
    tier: "NBFC",
    dicgcInsured: false,
    tenures: [
      { months: 12, rate: 7.85, seniorRate: 8.35 },
      { months: 24, rate: 8.2, seniorRate: 8.7 },
      { months: 36, rate: 8.38, seniorRate: 8.88 },
      { months: 60, rate: 8.47, seniorRate: 8.97 },
    ],
  },
  {
    bank: "LIC Housing Finance",
    tier: "NBFC",
    dicgcInsured: false,
    tenures: [
      { months: 12, rate: 7.25, seniorRate: 7.5 },
      { months: 24, rate: 7.45, seniorRate: 7.7 },
      { months: 36, rate: 7.75, seniorRate: 8.0 },
      { months: 60, rate: 7.75, seniorRate: 8.0 },
    ],
  },
];

export function getBestFDForTenure(
  months: number,
  dicgcOnly: boolean = true,
): { bank: string; rate: number; tier: string } {
  let best = { bank: "", rate: 0, tier: "" };
  for (const fd of FD_RATES) {
    if (dicgcOnly && !fd.dicgcInsured) continue;
    // pick the tenure closest to (or just above) requested
    let chosen: { months: number; rate: number; seniorRate: number } | null =
      null;
    for (const t of fd.tenures) {
      if (Math.abs(t.months - months) <= 6) {
        if (!chosen || Math.abs(t.months - months) < Math.abs(chosen.months - months))
          chosen = t;
      }
    }
    if (!chosen) continue;
    if (chosen.rate > best.rate) {
      best = { bank: fd.bank, rate: chosen.rate, tier: fd.tier };
    }
  }
  return best;
}
