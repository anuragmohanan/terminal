export function fmtPct(v: number, dp: number = 2): string {
  return `${v.toFixed(dp)}%`;
}

export function fmtBps(v: number): string {
  return `${v >= 0 ? "+" : ""}${Math.round(v)} bps`;
}

export function fmtRupee(v: number): string {
  return `₹${v.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

export function fmtRupeeShort(v: number): string {
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)}Cr`;
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
}

export function fmtMonths(m: number): string {
  if (m % 12 === 0) return `${m / 12}Y`;
  if (m < 12) return `${m}M`;
  const y = Math.floor(m / 12);
  const r = m % 12;
  return `${y}Y${r}M`;
}

export function fmtDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function categoryShort(cat: string): string {
  const map: Record<string, string> = {
    TIER1_NBFC: "NBFC-1",
    TIER2_NBFC: "NBFC-2",
    TIER3_NBFC: "NBFC-3",
    PSU_BANK: "PSU",
    PVT_BANK: "PVT-BK",
    SFB: "SFB",
    HFC: "HFC",
    MFI: "MFI",
    CORPORATE: "CORP",
    SOVEREIGN: "GOVT",
  };
  return map[cat] ?? cat;
}
