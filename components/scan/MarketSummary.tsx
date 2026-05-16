"use client";
import { BONDS } from "@/lib/data/bonds";
import { computeVerdict } from "@/lib/calculations/verdict";
import { riskAdjustedYield } from "@/lib/calculations/risk-adjusted-return";
import { calculateCreditSpread } from "@/lib/calculations/credit-spread";
import { useMemo } from "react";

export function MarketSummary() {
  const stats = useMemo(() => {
    const verdicts = BONDS.map((b) => ({ bond: b, v: computeVerdict(b) }));
    const avgYTM = BONDS.reduce((a, b) => a + b.ytm, 0) / BONDS.length;
    const avgSpread =
      BONDS.reduce((a, b) => a + calculateCreditSpread(b), 0) / BONDS.length;
    const highestYield = BONDS.reduce((max, b) => (b.ytm > max.ytm ? b : max));
    const safest = verdicts
      .filter((x) => ["AAA", "AA+", "AA"].includes(x.bond.rating))
      .sort(
        (a, b) =>
          riskAdjustedYield(b.bond).riskAdjustedYTM -
          riskAdjustedYield(a.bond).riskAdjustedYTM,
      )[0];
    const counts = { BUY: 0, ACCUMULATE: 0, HOLD: 0, AVOID: 0 };
    verdicts.forEach((v) => counts[v.v.rating]++);
    return { avgYTM, avgSpread, highestYield, safest, counts };
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-border-primary border border-border-primary mb-3">
      <Card
        label="AVG YTM"
        value={`${stats.avgYTM.toFixed(2)}%`}
        sub={`${BONDS.length} bonds`}
        amber
      />
      <Card
        label="AVG SPREAD vs G-SEC"
        value={`+${stats.avgSpread.toFixed(2)}%`}
        sub="UNIVERSE MEAN"
        amber
      />
      <Card
        label="HIGHEST YIELD"
        value={`${stats.highestYield.ytm.toFixed(2)}%`}
        sub={`${stats.highestYield.issuer.split(" ").slice(0, 2).join(" ")} · ${stats.highestYield.rating}`}
      />
      <Card
        label="SAFEST PICK"
        value={
          stats.safest
            ? `${stats.safest.bond.ytm.toFixed(2)}%`
            : "—"
        }
        sub={
          stats.safest
            ? `${stats.safest.bond.issuer.split(" ").slice(0, 2).join(" ")} · ${stats.safest.bond.rating}`
            : ""
        }
        color="positive"
      />
      <Card
        label="OPPORTUNITY MIX"
        value={`${stats.counts.BUY}·${stats.counts.ACCUMULATE}·${stats.counts.HOLD}·${stats.counts.AVOID}`}
        sub="BUY · ACC · HOLD · AVOID"
      />
    </div>
  );
}

function Card({
  label,
  value,
  sub,
  amber,
  color,
}: {
  label: string;
  value: string;
  sub: string;
  amber?: boolean;
  color?: "positive" | "negative";
}) {
  const valueColor = color === "positive"
    ? "text-status-positive"
    : color === "negative"
      ? "text-status-negative"
      : amber
        ? "text-accent-amber"
        : "text-text-primary";
  return (
    <div className="bg-bg-primary px-3 py-3">
      <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
        {label}
      </div>
      <div className={`text-[22px] font-bold tabular-nums mt-1 ${valueColor}`}>
        {value}
      </div>
      <div className="text-[10px] text-text-muted mt-0.5 uppercase tracking-wider">
        {sub}
      </div>
    </div>
  );
}
