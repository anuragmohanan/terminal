"use client";
import { useMemo, useState } from "react";
import { BONDS } from "@/lib/data/bonds";
import { getBestFDForTenure } from "@/lib/data/fd-rates";
import { riskAdjustedYield } from "@/lib/calculations/risk-adjusted-return";
import { computeVerdict } from "@/lib/calculations/verdict";
import { Rating } from "@/types";
import { SectionHeader } from "@/components/common/SectionHeader";
import { fmtPct, fmtRupee, categoryShort } from "@/lib/formatters";
import { useTerminal } from "@/context/TerminalContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

type RiskLevel = "AAA_ONLY" | "AA_PLUS" | "AA" | "ANY";

const RISK_RATINGS: Record<RiskLevel, Rating[]> = {
  AAA_ONLY: ["AAA"],
  AA_PLUS: ["AAA", "AA+"],
  AA: ["AAA", "AA+", "AA", "AA-"],
  ANY: ["AAA", "AA+", "AA", "AA-", "A+", "A", "A-", "BBB+", "BBB"],
};

const RISK_LABELS: Record<RiskLevel, string> = {
  AAA_ONLY: "AAA only",
  AA_PLUS: "AA+ and above",
  AA: "AA- and above",
  ANY: "Any rating",
};

export function FDEqScreen() {
  const [amount, setAmount] = useState(100000);
  const [tenure, setTenure] = useState(24);
  const [risk, setRisk] = useState<RiskLevel>("AA");
  const [dicgcOnly, setDicgcOnly] = useState(true);
  const { goToBond } = useTerminal();

  const bestFD = useMemo(
    () => getBestFDForTenure(tenure, dicgcOnly),
    [tenure, dicgcOnly],
  );

  const candidates = useMemo(() => {
    const allowed = RISK_RATINGS[risk];
    return BONDS.filter(
      (b) =>
        allowed.includes(b.rating) &&
        Math.abs(b.tenureMonths - tenure) <= 12,
    )
      .map((b) => {
        const ra = riskAdjustedYield(b);
        const v = computeVerdict(b);
        const advBps = (ra.riskAdjustedYTM - bestFD.rate) * 100;
        return { bond: b, ra, v, advBps };
      })
      .sort((a, b) => b.advBps - a.advBps)
      .slice(0, 5);
  }, [tenure, risk, bestFD]);

  const fdPostTax = bestFD.rate * 0.7; // 30% slab
  const winner = candidates[0];

  // Breakeven curve for top bond
  const breakeven = useMemo(() => {
    if (!winner) return [];
    const b = winner.bond;
    const tenureYears = b.tenureMonths / 12;
    const lgd = b.secured ? 0.4 : 0.6;
    const data: { dp: number; raYTM: number }[] = [];
    for (let dp = 0; dp <= 10; dp += 0.5) {
      const expLoss = (dp * lgd) / tenureYears;
      data.push({
        dp,
        raYTM: Math.max(0, b.ytm - expLoss),
      });
    }
    return data;
  }, [winner]);

  // FD return on amount
  const fdReturn = amount * Math.pow(1 + bestFD.rate / 100, tenure / 12);
  const bondReturn =
    winner &&
    amount * Math.pow(1 + winner.bond.ytm / 100, winner.bond.tenureMonths / 12);

  return (
    <div className="p-2 grid grid-cols-1 lg:grid-cols-5 gap-2">
      {/* INPUTS */}
      <div className="lg:col-span-2 space-y-2">
        <SectionHeader title="PARAMETERS" />
        <div className="border border-border-primary p-3 space-y-3">
          <Field label="INVESTMENT AMOUNT (₹)">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
              className="bg-bg-secondary border border-border-accent w-full px-2 py-1.5 text-[13px] tabular-nums focus:border-accent-amber focus:outline-none"
            />
            <div className="text-[10px] text-text-tertiary mt-1 uppercase tracking-wider">
              ≈ {fmtRupee(amount)}
            </div>
          </Field>
          <Field label={`TENURE (MONTHS) · ${tenure}M`}>
            <input
              type="range"
              min={6}
              max={84}
              step={6}
              value={tenure}
              onChange={(e) => setTenure(parseInt(e.target.value))}
              className="w-full accent-accent-amber"
            />
            <div className="flex justify-between text-[10px] text-text-muted mt-1">
              <span>6M</span>
              <span>24M</span>
              <span>60M</span>
              <span>84M</span>
            </div>
          </Field>
          <Field label="RISK TOLERANCE">
            <div className="space-y-1.5">
              {(Object.keys(RISK_LABELS) as RiskLevel[]).map((r) => (
                <label
                  key={r}
                  className="flex items-center gap-2 cursor-pointer text-[11px]"
                >
                  <input
                    type="radio"
                    checked={risk === r}
                    onChange={() => setRisk(r)}
                    className="accent-accent-amber"
                  />
                  <span className="uppercase tracking-wider">
                    {RISK_LABELS[r]}
                  </span>
                </label>
              ))}
            </div>
          </Field>
          <Field label="FD UNIVERSE">
            <label className="flex items-center gap-2 cursor-pointer text-[11px]">
              <input
                type="checkbox"
                checked={dicgcOnly}
                onChange={() => setDicgcOnly(!dicgcOnly)}
                className="accent-accent-amber"
              />
              <span className="uppercase tracking-wider">
                DICGC-INSURED ONLY
              </span>
            </label>
          </Field>
        </div>

        <SectionHeader title="BEST FD AT TENURE" />
        <div className="border border-border-primary p-3">
          <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
            {bestFD.tier} · {dicgcOnly ? "DICGC INSURED" : "MIXED"}
          </div>
          <div className="text-[18px] font-bold text-text-primary mt-1">
            {bestFD.bank}
          </div>
          <div className="text-[32px] font-bold text-accent-amber tabular-nums mt-1">
            {bestFD.rate.toFixed(2)}%
          </div>
          <div className="text-[10px] text-text-muted uppercase tracking-wider mt-1">
            POST-TAX (30% SLAB): {fdPostTax.toFixed(2)}%
          </div>
          <div className="border-t border-border-secondary mt-3 pt-2 text-[11px]">
            <div className="flex justify-between text-text-secondary">
              <span>MATURITY VALUE</span>
              <span className="tabular-nums">{fmtRupee(fdReturn)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* RESULTS */}
      <div className="lg:col-span-3 space-y-2">
        <SectionHeader
          title={`TOP BONDS · RISK ${risk.replace("_", " ")} · ~${tenure}M`}
        />
        <div className="border border-border-primary overflow-x-auto">
          <table className="w-full text-[11px] tabular-nums">
            <thead>
              <tr className="bg-bg-secondary text-[10px] uppercase tracking-wider text-text-tertiary border-b border-border-primary">
                <th className="text-left px-3 py-2">ISSUER</th>
                <th className="text-left px-3 py-2">CAT</th>
                <th className="text-left px-3 py-2">RATING</th>
                <th className="text-right px-3 py-2">YTM</th>
                <th className="text-right px-3 py-2">RISK-ADJ</th>
                <th className="text-right px-3 py-2">vs FD</th>
                <th className="text-left px-3 py-2">VERDICT</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((c) => (
                <tr
                  key={c.bond.id}
                  onClick={() => goToBond(c.bond.id)}
                  className="border-b border-border-secondary cursor-pointer hover:bg-bg-hover"
                >
                  <td className="px-3 py-2 text-text-primary">
                    {c.bond.issuer.split(" ").slice(0, 3).join(" ")}
                  </td>
                  <td className="px-3 py-2 text-text-secondary text-[10px]">
                    {categoryShort(c.bond.issuerCategory)}
                  </td>
                  <td className="px-3 py-2 text-accent-amber">{c.bond.rating}</td>
                  <td className="px-3 py-2 text-right text-text-primary">
                    {fmtPct(c.bond.ytm)}
                  </td>
                  <td className="px-3 py-2 text-right text-status-warning">
                    {fmtPct(c.ra.riskAdjustedYTM)}
                  </td>
                  <td
                    className={
                      c.advBps > 0
                        ? "px-3 py-2 text-right text-status-positive font-semibold"
                        : "px-3 py-2 text-right text-status-negative"
                    }
                  >
                    {c.advBps > 0 ? "+" : ""}
                    {Math.round(c.advBps)} bps
                  </td>
                  <td className="px-3 py-2 text-[10px] font-bold uppercase">
                    {c.v.rating}
                  </td>
                </tr>
              ))}
              {candidates.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center py-6 text-text-tertiary"
                  >
                    NO BONDS MATCH SELECTED RISK & TENURE BAND
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {winner && (
          <>
            <SectionHeader title="BREAKEVEN ANALYSIS · TOP CANDIDATE" />
            <div className="border border-border-primary p-3">
              <div className="text-[11px] text-text-secondary mb-2 font-sans">
                For{" "}
                <span className="text-accent-amber font-semibold">
                  {winner.bond.issuer}
                </span>{" "}
                at {winner.bond.ytm.toFixed(2)}% YTM — how high would the
                default probability need to rise before the FD wins risk-adjusted?
                Reference line shows current{" "}
                {winner.ra.defaultProbability.toFixed(2)}% expected default
                probability.
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={breakeven}>
                    <CartesianGrid strokeDasharray="2 2" stroke="#262626" />
                    <XAxis
                      dataKey="dp"
                      tick={{ fill: "#a3a3a3", fontSize: 10 }}
                      stroke="#525252"
                      unit="%"
                      label={{
                        value: "Default Probability",
                        fill: "#737373",
                        fontSize: 9,
                        position: "insideBottom",
                        offset: -2,
                      }}
                    />
                    <YAxis
                      tick={{ fill: "#a3a3a3", fontSize: 10 }}
                      stroke="#525252"
                      unit="%"
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#000000",
                        border: "1px solid #ff8c00",
                        fontSize: 11,
                        borderRadius: 0,
                      }}
                      labelStyle={{ color: "#ff8c00" }}
                      formatter={(v: unknown) => Number(v).toFixed(2)}
                    />
                    <ReferenceLine
                      y={bestFD.rate}
                      stroke="#00c853"
                      strokeDasharray="4 2"
                      label={{
                        value: `FD ${bestFD.rate.toFixed(2)}%`,
                        fill: "#00c853",
                        fontSize: 9,
                        position: "right",
                      }}
                    />
                    <ReferenceLine
                      x={winner.ra.defaultProbability}
                      stroke="#ff8c00"
                      strokeDasharray="2 2"
                      label={{
                        value: "CURRENT",
                        fill: "#ff8c00",
                        fontSize: 9,
                        position: "top",
                      }}
                    />
                    <Bar
                      dataKey="raYTM"
                      fill="#ff8c00"
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="border-2 border-accent-amber p-3">
              <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
                RECOMMENDATION
              </div>
              <div className="text-[13px] mt-2 text-text-primary font-sans leading-relaxed">
                For{" "}
                <span className="font-bold text-accent-amber">
                  {fmtRupee(amount)}
                </span>{" "}
                over <span className="font-bold">{tenure} months</span>, the best
                risk-adjusted choice is{" "}
                <span className="font-bold text-accent-amber">
                  {winner.advBps > 0 ? winner.bond.issuer : bestFD.bank}
                </span>{" "}
                ({winner.advBps > 0 ? "bond" : "FD"}). Bond would return{" "}
                <span className="text-status-positive font-semibold">
                  {fmtRupee(bondReturn ?? 0)}
                </span>{" "}
                at maturity (gross, pre-default). FD returns{" "}
                <span className="text-status-neutral font-semibold">
                  {fmtRupee(fdReturn)}
                </span>{" "}
                guaranteed (DICGC up to ₹5L per bank).
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-text-tertiary mb-1.5">
        {label}
      </div>
      {children}
    </div>
  );
}
