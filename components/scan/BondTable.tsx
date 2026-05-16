"use client";
import { Bond, Rating, Verdict } from "@/types";
import { useMemo, useState } from "react";
import { useTerminal } from "@/context/TerminalContext";
import { computeVerdict } from "@/lib/calculations/verdict";
import { calculateCreditSpread } from "@/lib/calculations/credit-spread";
import { calculateFairValue } from "@/lib/calculations/fair-value";
import {
  fmtPct,
  fmtMonths,
  fmtRupee,
  fmtRupeeShort,
  categoryShort,
} from "@/lib/formatters";
import clsx from "clsx";
import { Check, Square } from "lucide-react";

type SortKey =
  | "issuer"
  | "rating"
  | "tenure"
  | "ytm"
  | "spread"
  | "fair"
  | "price"
  | "min"
  | "liq"
  | "score";

interface Row {
  bond: Bond;
  spread: number;
  fairPremium: number;
  verdict: Verdict;
  score: number;
}

const RATING_ORDER: Rating[] = [
  "AAA",
  "AA+",
  "AA",
  "AA-",
  "A+",
  "A",
  "A-",
  "BBB+",
  "BBB",
  "BBB-",
  "BB+",
  "BB",
];

function ratingColor(r: Rating): string {
  if (r === "AAA") return "text-text-primary";
  if (r.startsWith("AA")) return "text-accent-amber";
  if (r.startsWith("A")) return "text-status-warning";
  return "text-status-negative";
}

function ytmColor(y: number): string {
  if (y >= 10) return "text-status-positive";
  if (y >= 8) return "text-text-primary";
  return "text-text-secondary";
}

function verdictStatus(v: Verdict) {
  switch (v) {
    case "BUY":
      return { color: "text-status-positive border-status-positive bg-status-positive/10" };
    case "ACCUMULATE":
      return { color: "text-accent-amber border-accent-amber bg-accent-amber/10" };
    case "HOLD":
      return { color: "text-status-neutral border-status-neutral bg-status-neutral/10" };
    case "AVOID":
      return { color: "text-status-negative border-status-negative bg-status-negative/10" };
  }
}

interface Props {
  bonds: Bond[];
}

export function BondTable({ bonds }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("ytm");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const { goToBond, compareList, toggleCompare } = useTerminal();

  const rows: Row[] = useMemo(
    () =>
      bonds.map((b) => {
        const v = computeVerdict(b);
        const fv = calculateFairValue(b);
        return {
          bond: b,
          spread: calculateCreditSpread(b),
          fairPremium: fv.premiumDiscount,
          verdict: v.rating,
          score: v.score,
        };
      }),
    [bonds],
  );

  const sorted = useMemo(() => {
    const arr = [...rows];
    arr.sort((a, b) => {
      let av: number | string;
      let bv: number | string;
      switch (sortKey) {
        case "issuer":
          av = a.bond.issuer;
          bv = b.bond.issuer;
          break;
        case "rating":
          av = RATING_ORDER.indexOf(a.bond.rating);
          bv = RATING_ORDER.indexOf(b.bond.rating);
          break;
        case "tenure":
          av = a.bond.tenureMonths;
          bv = b.bond.tenureMonths;
          break;
        case "ytm":
          av = a.bond.ytm;
          bv = b.bond.ytm;
          break;
        case "spread":
          av = a.spread;
          bv = b.spread;
          break;
        case "fair":
          av = a.fairPremium;
          bv = b.fairPremium;
          break;
        case "price":
          av = a.bond.marketPrice;
          bv = b.bond.marketPrice;
          break;
        case "min":
          av = a.bond.minInvestment;
          bv = b.bond.minInvestment;
          break;
        case "liq":
          av = a.bond.liquidityScore;
          bv = b.bond.liquidityScore;
          break;
        case "score":
          av = a.score;
          bv = b.score;
          break;
      }
      if (typeof av === "string" && typeof bv === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === "asc"
        ? (av as number) - (bv as number)
        : (bv as number) - (av as number);
    });
    return arr;
  }, [rows, sortKey, sortDir]);

  function toggleSort(k: SortKey) {
    if (sortKey === k) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir("desc");
    }
  }

  return (
    <div className="border border-border-primary overflow-x-auto">
      <table className="w-full text-[11px] tabular-nums">
        <thead className="sticky top-0 bg-bg-secondary z-10">
          <tr className="border-b border-border-primary text-[10px] uppercase tracking-wider text-text-tertiary">
            <th className="w-8 text-center font-normal py-2">#</th>
            <th className="w-8 text-center font-normal py-2">CMP</th>
            <Th label="ISSUER" k="issuer" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="left" />
            <th className="w-16 px-2 text-left font-normal">CAT</th>
            <Th label="RATING" k="rating" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="left" />
            <Th label="TENURE" k="tenure" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="right" />
            <Th label="YTM" k="ytm" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="right" />
            <Th label="SPREAD" k="spread" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="right" />
            <Th label="vs FAIR" k="fair" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="right" />
            <Th label="PRICE" k="price" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="right" />
            <Th label="MIN" k="min" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="right" />
            <Th label="LIQ" k="liq" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="center" />
            <th className="px-2 text-left font-normal">VERDICT</th>
            <Th label="SCORE" k="score" sortKey={sortKey} sortDir={sortDir} onClick={toggleSort} align="right" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((r, i) => {
            const v = verdictStatus(r.verdict);
            const inCompare = compareList.includes(r.bond.id);
            return (
              <tr
                key={r.bond.id}
                onClick={() => goToBond(r.bond.id)}
                className={clsx(
                  "h-8 border-b border-border-secondary cursor-pointer hover:bg-bg-hover",
                  i % 2 === 1 && "bg-bg-secondary/40",
                )}
              >
                <td className="text-center text-text-tertiary text-[10px]">{i + 1}</td>
                <td className="text-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCompare(r.bond.id);
                    }}
                    className="inline-flex items-center justify-center text-text-tertiary hover:text-accent-amber"
                    title="Add to compare"
                  >
                    {inCompare ? (
                      <Check size={11} className="text-accent-amber" />
                    ) : (
                      <Square size={11} />
                    )}
                  </button>
                </td>
                <td className="px-2 text-text-primary truncate max-w-[200px]" title={r.bond.issuer}>
                  {r.bond.issuer}
                </td>
                <td className="px-2 text-[10px] text-text-secondary uppercase">
                  {categoryShort(r.bond.issuerCategory)}
                </td>
                <td className={clsx("px-2 font-semibold", ratingColor(r.bond.rating))}>
                  {r.bond.rating}
                </td>
                <td className="px-2 text-right text-text-secondary">
                  {fmtMonths(r.bond.tenureMonths)}
                </td>
                <td className={clsx("px-2 text-right font-semibold", ytmColor(r.bond.ytm))}>
                  {fmtPct(r.bond.ytm)}
                </td>
                <td className="px-2 text-right text-text-secondary">
                  +{r.spread.toFixed(2)}%
                </td>
                <td
                  className={clsx(
                    "px-2 text-right",
                    r.fairPremium < -0.5
                      ? "text-status-positive"
                      : r.fairPremium > 0.5
                        ? "text-status-negative"
                        : "text-text-secondary",
                  )}
                >
                  {r.fairPremium >= 0 ? "▲" : "▼"} {Math.abs(r.fairPremium).toFixed(2)}%
                </td>
                <td className="px-2 text-right text-text-secondary">
                  {fmtRupee(r.bond.marketPrice)}
                </td>
                <td className="px-2 text-right text-text-tertiary">
                  {fmtRupeeShort(r.bond.minInvestment)}
                </td>
                <td className="px-2 text-center text-accent-amber tracking-tighter">
                  {"●".repeat(r.bond.liquidityScore)}
                  <span className="text-text-muted">{"●".repeat(5 - r.bond.liquidityScore)}</span>
                </td>
                <td className="px-2">
                  <span
                    className={clsx(
                      "inline-block px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border",
                      v.color,
                    )}
                  >
                    {r.verdict}
                  </span>
                </td>
                <td
                  className={clsx(
                    "px-2 text-right font-bold",
                    r.score >= 75
                      ? "text-status-positive"
                      : r.score >= 60
                        ? "text-accent-amber"
                        : r.score >= 40
                          ? "text-status-neutral"
                          : "text-status-negative",
                  )}
                >
                  {r.score}
                </td>
              </tr>
            );
          })}
          {sorted.length === 0 && (
            <tr>
              <td colSpan={14} className="text-center py-8 text-text-tertiary">
                NO BONDS MATCH CURRENT FILTERS
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Th({
  label,
  k,
  sortKey,
  sortDir,
  onClick,
  align,
}: {
  label: string;
  k: SortKey;
  sortKey: SortKey;
  sortDir: "asc" | "desc";
  onClick: (k: SortKey) => void;
  align: "left" | "right" | "center";
}) {
  const active = sortKey === k;
  return (
    <th
      className={clsx(
        "px-2 font-normal cursor-pointer hover:text-accent-amber select-none",
        align === "left" && "text-left",
        align === "right" && "text-right",
        align === "center" && "text-center",
        active && "text-accent-amber",
      )}
      onClick={() => onClick(k)}
    >
      {label}
      {active && <span className="ml-1">{sortDir === "asc" ? "▲" : "▼"}</span>}
    </th>
  );
}
