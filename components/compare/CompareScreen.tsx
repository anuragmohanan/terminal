"use client";
import { useTerminal } from "@/context/TerminalContext";
import { BONDS } from "@/lib/data/bonds";
import { computeVerdict } from "@/lib/calculations/verdict";
import { calculateFairValue } from "@/lib/calculations/fair-value";
import { calculateCreditSpread } from "@/lib/calculations/credit-spread";
import { riskAdjustedYield } from "@/lib/calculations/risk-adjusted-return";
import { fdEquivalentRate } from "@/lib/calculations/fd-equivalence";
import { fmtPct, fmtRupee, fmtMonths, categoryShort } from "@/lib/formatters";
import { StatusPill } from "@/components/common/StatusPill";
import { SectionHeader } from "@/components/common/SectionHeader";
import { X } from "lucide-react";
import clsx from "clsx";

export function CompareScreen() {
  const { compareList, toggleCompare, clearCompare, goToBond, setScreen } =
    useTerminal();
  const bonds = compareList
    .map((id) => BONDS.find((b) => b.id === id)!)
    .filter(Boolean);

  if (bonds.length === 0) {
    return (
      <div className="p-8 text-center text-text-tertiary text-[12px]">
        <div className="mb-3 uppercase tracking-wider">
          NO BONDS IN COMPARE LIST
        </div>
        <button
          onClick={() => setScreen("SCAN")}
          className="text-accent-amber border border-accent-amber px-3 py-2 text-[11px] uppercase tracking-wider hover:bg-accent-amber hover:text-black"
        >
          → ADD BONDS FROM SCAN
        </button>
      </div>
    );
  }

  const rows = bonds.map((b) => {
    const v = computeVerdict(b);
    const fv = calculateFairValue(b);
    const ra = riskAdjustedYield(b);
    const fd = fdEquivalentRate(b);
    const spread = calculateCreditSpread(b);
    return { bond: b, v, fv, ra, fd, spread };
  });

  // winning column per metric
  function maxIdx(values: number[]) {
    let best = 0;
    for (let i = 1; i < values.length; i++) if (values[i] > values[best]) best = i;
    return best;
  }
  function minIdx(values: number[]) {
    let best = 0;
    for (let i = 1; i < values.length; i++) if (values[i] < values[best]) best = i;
    return best;
  }

  const ytmWinner = maxIdx(rows.map((r) => r.bond.ytm));
  const raWinner = maxIdx(rows.map((r) => r.ra.riskAdjustedYTM));
  const spreadWinner = maxIdx(rows.map((r) => r.spread));
  const dpWinner = minIdx(rows.map((r) => r.ra.defaultProbability));
  const fairWinner = minIdx(rows.map((r) => r.fv.premiumDiscount));
  const scoreWinner = maxIdx(rows.map((r) => r.v.score));
  const liqWinner = maxIdx(rows.map((r) => r.bond.liquidityScore));

  const metrics: {
    label: string;
    render: (i: number) => React.ReactNode;
    winner?: number;
  }[] = [
    { label: "CATEGORY", render: (i) => categoryShort(rows[i].bond.issuerCategory) },
    { label: "RATING", render: (i) => rows[i].bond.rating },
    { label: "TENURE", render: (i) => fmtMonths(rows[i].bond.tenureMonths) },
    { label: "YTM", render: (i) => fmtPct(rows[i].bond.ytm), winner: ytmWinner },
    { label: "COUPON", render: (i) => fmtPct(rows[i].bond.coupon) },
    { label: "MARKET PRICE", render: (i) => fmtRupee(rows[i].bond.marketPrice) },
    { label: "FAIR PRICE", render: (i) => fmtRupee(rows[i].fv.fairPrice) },
    {
      label: "vs FAIR",
      render: (i) => `${rows[i].fv.premiumDiscount >= 0 ? "+" : ""}${rows[i].fv.premiumDiscount.toFixed(2)}%`,
      winner: fairWinner,
    },
    { label: "CREDIT SPREAD", render: (i) => `+${rows[i].spread.toFixed(2)}%`, winner: spreadWinner },
    {
      label: "RISK-ADJ YTM",
      render: (i) => fmtPct(rows[i].ra.riskAdjustedYTM),
      winner: raWinner,
    },
    {
      label: "DEFAULT PROB",
      render: (i) => `${rows[i].ra.defaultProbability.toFixed(2)}%`,
      winner: dpWinner,
    },
    { label: "vs BEST FD", render: (i) => `${rows[i].fd.fdAdvantage > 0 ? "+" : ""}${Math.round(-rows[i].fd.fdAdvantage)} bps`, winner: minIdx(rows.map((r) => r.fd.fdAdvantage)) },
    { label: "LIQUIDITY", render: (i) => `${rows[i].bond.liquidityScore}/5`, winner: liqWinner },
    { label: "SECURED", render: (i) => (rows[i].bond.secured ? "YES" : "NO") },
    { label: "SCORE", render: (i) => rows[i].v.score, winner: scoreWinner },
  ];

  return (
    <div className="p-2">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[11px] uppercase tracking-wider text-text-tertiary">
          COMPARING {rows.length} BOND{rows.length > 1 ? "S" : ""} ·{" "}
          <span className="text-status-positive">●</span> = WINNING METRIC
        </div>
        <button
          onClick={clearCompare}
          className="text-[10px] uppercase tracking-wider text-text-tertiary border border-border-accent px-2 py-1 hover:border-status-negative hover:text-status-negative"
        >
          CLEAR ALL
        </button>
      </div>
      <div className="border border-border-primary overflow-x-auto">
        <table className="w-full text-[11px] tabular-nums">
          <thead>
            <tr className="bg-bg-secondary border-b border-border-primary">
              <th className="text-left text-[10px] uppercase tracking-wider text-text-tertiary px-3 py-2 w-44">
                METRIC
              </th>
              {rows.map((r, i) => (
                <th
                  key={r.bond.id}
                  className="text-left px-3 py-2 border-l border-border-primary min-w-[180px]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <button
                        onClick={() => goToBond(r.bond.id)}
                        className="text-text-primary text-[12px] font-bold hover:text-accent-amber text-left"
                      >
                        {r.bond.issuer.split(" ").slice(0, 3).join(" ")}
                      </button>
                      <div className="text-[10px] text-text-tertiary mt-0.5">
                        {r.bond.id}
                      </div>
                      <div className="mt-1">
                        <StatusPill
                          status={
                            r.v.rating === "BUY"
                              ? "positive"
                              : r.v.rating === "ACCUMULATE"
                                ? "amber"
                                : r.v.rating === "HOLD"
                                  ? "neutral"
                                  : "negative"
                          }
                          label={r.v.rating}
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => toggleCompare(r.bond.id)}
                      className="text-text-tertiary hover:text-status-negative"
                    >
                      <X size={12} />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.map((m) => (
              <tr key={m.label} className="border-b border-border-secondary">
                <td className="px-3 py-2 text-[10px] uppercase tracking-wider text-text-tertiary">
                  {m.label}
                </td>
                {rows.map((r, i) => (
                  <td
                    key={r.bond.id}
                    className={clsx(
                      "px-3 py-2 border-l border-border-secondary",
                      m.winner === i && "bg-status-positive/10 text-status-positive font-semibold",
                    )}
                  >
                    {m.winner === i && (
                      <span className="text-status-positive mr-1">●</span>
                    )}
                    {m.render(i)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionHeader title="OVERALL WINNER" />
      <div className="border-2 border-accent-amber p-3">
        <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
          HIGHEST COMPOSITE SCORE
        </div>
        <div className="text-[18px] font-bold text-accent-amber mt-1">
          {rows[scoreWinner].bond.issuer}
        </div>
        <div className="text-[11px] text-text-secondary mt-1">
          Score {rows[scoreWinner].v.score} · YTM{" "}
          {rows[scoreWinner].bond.ytm.toFixed(2)}% · Risk-Adj{" "}
          {rows[scoreWinner].ra.riskAdjustedYTM.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}
