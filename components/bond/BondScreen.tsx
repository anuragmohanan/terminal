"use client";
import { useTerminal } from "@/context/TerminalContext";
import { BONDS } from "@/lib/data/bonds";
import { getIssuer } from "@/lib/data/issuers";
import { computeVerdict } from "@/lib/calculations/verdict";
import { calculateFairValue } from "@/lib/calculations/fair-value";
import { calculateCreditSpread } from "@/lib/calculations/credit-spread";
import { riskAdjustedYield } from "@/lib/calculations/risk-adjusted-return";
import { fdEquivalentRate } from "@/lib/calculations/fd-equivalence";
import { interpolateGSec } from "@/lib/data/g-sec-curve";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StatusPill } from "@/components/common/StatusPill";
import {
  fmtPct,
  fmtRupee,
  fmtMonths,
  fmtDate,
  categoryShort,
  fmtBps,
} from "@/lib/formatters";
import { BondCharts } from "./BondCharts";
import { ArrowLeft, Plus, Check } from "lucide-react";
import clsx from "clsx";

export function BondScreen() {
  const { selectedBondId, setScreen, compareList, toggleCompare } =
    useTerminal();
  const bond = BONDS.find((b) => b.id === selectedBondId);
  if (!bond) {
    return (
      <div className="p-8 text-text-tertiary text-center">
        NO BOND SELECTED · RETURN TO F1 SCAN
      </div>
    );
  }
  const issuer = getIssuer(bond.issuer);
  const fv = calculateFairValue(bond);
  const ra = riskAdjustedYield(bond);
  const fd = fdEquivalentRate(bond);
  const verdict = computeVerdict(bond);
  const spread = calculateCreditSpread(bond);
  const gSec = interpolateGSec(bond.tenureMonths);
  const inCompare = compareList.includes(bond.id);

  const vColor =
    verdict.rating === "BUY"
      ? "positive"
      : verdict.rating === "ACCUMULATE"
        ? "amber"
        : verdict.rating === "HOLD"
          ? "neutral"
          : "negative";

  return (
    <div className="p-2">
      {/* HEADER */}
      <div className="border border-border-primary p-3 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <button
              onClick={() => setScreen("SCAN")}
              className="text-text-tertiary hover:text-accent-amber flex items-center gap-1 text-[10px] uppercase tracking-wider"
            >
              <ArrowLeft size={11} /> SCAN
            </button>
            <span className="text-border-accent">|</span>
            <span className="text-[10px] uppercase tracking-wider text-text-tertiary">
              {bond.id} · {bond.platform}
            </span>
          </div>
          <div className="text-[20px] font-bold text-text-primary">
            {bond.issuer}
          </div>
          <div className="text-[11px] text-text-secondary tabular-nums">
            ISIN {bond.isin} · {categoryShort(bond.issuerCategory)} · RATED{" "}
            {bond.rating} BY {bond.ratingAgency}
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {bond.tags.map((t) => (
              <span
                key={t}
                className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 border border-border-accent text-text-tertiary"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
              SCORE
            </div>
            <div
              className={clsx(
                "text-[32px] font-bold tabular-nums leading-none",
                verdict.score >= 75
                  ? "text-status-positive"
                  : verdict.score >= 60
                    ? "text-accent-amber"
                    : verdict.score >= 40
                      ? "text-status-neutral"
                      : "text-status-negative",
              )}
            >
              {verdict.score}
            </div>
            <div className="text-[10px] text-text-muted">/ 100</div>
          </div>
          <StatusPill status={vColor} label={verdict.rating} size="md" />
          <button
            onClick={() => toggleCompare(bond.id)}
            className={clsx(
              "h-9 px-3 text-[11px] uppercase tracking-wider font-semibold border flex items-center gap-1",
              inCompare
                ? "bg-accent-amber border-accent-amber text-black"
                : "border-accent-amber text-accent-amber hover:bg-accent-amber hover:text-black",
            )}
          >
            {inCompare ? <Check size={12} /> : <Plus size={12} />}
            {inCompare ? "IN COMPARE" : "ADD TO COMPARE"}
          </button>
        </div>
      </div>

      {/* Body: two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-2 mt-2">
        {/* LEFT — metrics + charts */}
        <div className="lg:col-span-3 space-y-2">
          <SectionHeader title="KEY METRICS" />
          <div className="grid grid-cols-4 gap-px bg-border-primary border border-border-primary">
            <Cell label="YTM" value={fmtPct(bond.ytm)} amber sub="ANNUALISED" />
            <Cell label="COUPON" value={fmtPct(bond.coupon)} sub={bond.paymentFrequency} />
            <Cell label="MARKET PRICE" value={fmtRupee(bond.marketPrice)} sub={`FV ${fmtRupee(bond.faceValue)}`} />
            <Cell
              label="FAIR PRICE"
              value={fmtRupee(fv.fairPrice)}
              sub={`@ ${fv.fairYTM.toFixed(2)}% YTM`}
              color={fv.verdict === "UNDERVALUED" ? "positive" : fv.verdict === "OVERVALUED" ? "negative" : undefined}
            />
            <Cell
              label="PREMIUM/DISCOUNT"
              value={`${fv.premiumDiscount >= 0 ? "+" : ""}${fv.premiumDiscount.toFixed(2)}%`}
              sub={fv.verdict}
              color={fv.verdict === "UNDERVALUED" ? "positive" : fv.verdict === "OVERVALUED" ? "negative" : undefined}
            />
            <Cell
              label="CREDIT SPREAD"
              value={`+${spread.toFixed(2)}%`}
              sub={`G-SEC ${gSec.toFixed(2)}%`}
            />
            <Cell label="TENURE" value={fmtMonths(bond.tenureMonths)} sub="REMAINING" />
            <Cell label="MATURITY" value={fmtDate(bond.maturityDate)} sub="REDEMPTION" />
            <Cell
              label="RISK-ADJ YTM"
              value={fmtPct(ra.riskAdjustedYTM)}
              sub={`- ${ra.expectedLoss.toFixed(2)}% EXP LOSS`}
              color="warning"
            />
            <Cell
              label="FD-EQUIVALENT"
              value={fmtPct(ra.riskAdjustedYTM)}
              sub={`vs ${fd.bestFDBank.split(" ")[0]} ${fd.bestAvailableFDRate.toFixed(2)}%`}
              color={fd.fdAdvantage < 0 ? "positive" : "negative"}
            />
            <Cell
              label="DEFAULT PROB"
              value={`${ra.defaultProbability.toFixed(2)}%`}
              sub={`OVER ${bond.tenureMonths}M`}
              color={ra.defaultProbability > 2 ? "negative" : "warning"}
            />
            <Cell
              label="LIQUIDITY"
              value={`${bond.liquidityScore} / 5`}
              sub={bond.secured ? "SECURED" : "UNSECURED"}
            />
          </div>

          <SectionHeader title="POSITIONING" />
          <BondCharts bond={bond} />
        </div>

        {/* RIGHT — analysis */}
        <div className="lg:col-span-2 space-y-2">
          <SectionHeader title="ISSUER PROFILE" />
          {issuer ? (
            <div className="border border-border-primary p-3 text-[11px] space-y-1.5">
              <Row label="CATEGORY" value={categoryShort(issuer.category)} />
              <Row label="PROMOTERS" value={issuer.promoters} />
              <Row label="FOUNDED" value={String(issuer.yearFounded)} />
              <Row label="LISTED" value={issuer.listed ? "YES" : "NO"} />
              {issuer.aum && <Row label="AUM" value={`₹${(issuer.aum / 1000).toFixed(1)}K Cr`} />}
              {issuer.capitalAdequacy && (
                <Row label="CRAR" value={`${issuer.capitalAdequacy.toFixed(1)}%`} />
              )}
              {issuer.grossNPA !== undefined && (
                <Row label="GROSS NPA" value={`${issuer.grossNPA.toFixed(2)}%`} />
              )}
              {issuer.netNPA !== undefined && (
                <Row label="NET NPA" value={`${issuer.netNPA.toFixed(2)}%`} />
              )}
              <div className="pt-2 mt-2 border-t border-border-secondary text-text-secondary leading-relaxed font-sans">
                {issuer.notes}
              </div>
            </div>
          ) : (
            <div className="text-text-tertiary text-[11px] p-3 border border-border-primary">
              Issuer profile not available.
            </div>
          )}

          <SectionHeader title="THESIS" />
          <div className="border border-border-primary p-3 text-[11px] leading-relaxed font-sans text-text-secondary">
            <Thesis bond={bond} />
          </div>

          <SectionHeader title="KEY RISKS" />
          <ul className="border border-border-primary p-3 text-[11px] space-y-1.5 font-sans text-text-secondary list-none">
            {generateRisks(bond).map((r, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-status-negative">▸</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>

          <SectionHeader title="VERDICT" />
          <div className="border-2 border-accent-amber p-3">
            <div className="flex items-center justify-between mb-3">
              <StatusPill status={vColor} label={verdict.rating} size="md" />
              <div className="text-[24px] font-bold tabular-nums text-accent-amber">
                {verdict.score}
                <span className="text-text-muted text-[12px]">/100</span>
              </div>
            </div>
            <div className="h-2 bg-bg-tertiary mb-3">
              <div
                className={clsx(
                  "h-full",
                  verdict.score >= 75
                    ? "bg-status-positive"
                    : verdict.score >= 60
                      ? "bg-accent-amber"
                      : verdict.score >= 40
                        ? "bg-status-neutral"
                        : "bg-status-negative",
                )}
                style={{ width: `${verdict.score}%` }}
              />
            </div>
            <ol className="text-[11px] space-y-1.5 font-sans text-text-secondary">
              {verdict.reasoning.map((r, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-accent-amber tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{r}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3 pt-3 border-t border-border-accent text-[11px]">
              <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
                FD ALTERNATIVE
              </div>
              <div className="text-text-primary mt-1">
                {fd.bestFDBank} @ {fd.bestAvailableFDRate.toFixed(2)}% ·{" "}
                <span
                  className={clsx(
                    "font-semibold",
                    fd.fdAdvantage < 0 ? "text-status-positive" : "text-status-negative",
                  )}
                >
                  BOND {fd.fdAdvantage < 0 ? "WINS" : "LOSES"} BY {fmtBps(Math.abs(fd.fdAdvantage))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cell({
  label,
  value,
  sub,
  amber,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  amber?: boolean;
  color?: "positive" | "negative" | "warning";
}) {
  const c = color
    ? {
        positive: "text-status-positive",
        negative: "text-status-negative",
        warning: "text-status-warning",
      }[color]
    : amber
      ? "text-accent-amber"
      : "text-text-primary";
  return (
    <div className="bg-bg-primary p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-text-tertiary">
        {label}
      </div>
      <div className={`text-[16px] font-bold tabular-nums mt-1 ${c}`}>
        {value}
      </div>
      {sub && (
        <div className="text-[9px] text-text-muted mt-0.5 uppercase tracking-wider">
          {sub}
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-[11px]">
      <span className="text-text-tertiary uppercase tracking-wider text-[10px]">
        {label}
      </span>
      <span className="text-text-primary tabular-nums text-right">{value}</span>
    </div>
  );
}

function Thesis({ bond }: { bond: import("@/types").Bond }) {
  const spread = calculateCreditSpread(bond);
  const ra = riskAdjustedYield(bond);
  const fd = fdEquivalentRate(bond);
  const gSec = interpolateGSec(bond.tenureMonths);
  const fdAdvBps = -fd.fdAdvantage;
  const issuerShort = bond.issuer.split(" ").slice(0, 2).join(" ");

  return (
    <p>
      {issuerShort} at {bond.rating} offers {bond.ytm.toFixed(2)}% YTM for{" "}
      {fmtMonths(bond.tenureMonths)} — a {(spread * 100).toFixed(0)} bps spread
      over the {gSec.toFixed(2)}% G-Sec.{" "}
      {ra.defaultProbability < 0.5
        ? "Default probability is negligible given the rating bucket. "
        : `Estimated cumulative default probability over the tenure is ${ra.defaultProbability.toFixed(2)}%. `}
      Risk-adjusted yield works out to {ra.riskAdjustedYTM.toFixed(2)}%, which{" "}
      {fdAdvBps > 0
        ? `beats the best DICGC-insured FD (${fd.bestFDBank} @ ${fd.bestAvailableFDRate.toFixed(2)}%) by ${Math.round(fdAdvBps)} bps`
        : `trails the best DICGC-insured FD (${fd.bestFDBank} @ ${fd.bestAvailableFDRate.toFixed(2)}%) by ${Math.round(-fdAdvBps)} bps`}
      .{" "}
      {fdAdvBps > 100
        ? "The credit premium meaningfully compensates for the risk."
        : fdAdvBps > 0
          ? "The credit premium is marginal — weigh liquidity and issuer conviction."
          : "On a pure risk-adjusted basis the FD is the better deal."}
    </p>
  );
}

function generateRisks(bond: import("@/types").Bond): string[] {
  const risks: string[] = [];
  const ra = riskAdjustedYield(bond);
  risks.push(
    `Credit risk: ${bond.rating} cumulative default probability over ${bond.tenureMonths}M is ~${ra.defaultProbability.toFixed(2)}%. ${bond.secured ? "Secured — assume 40% LGD." : "Unsecured — assume 60% LGD."}`,
  );
  if (bond.liquidityScore <= 2) {
    risks.push(
      "Low secondary-market liquidity — exit before maturity may require accepting a discount.",
    );
  }
  if (bond.callable) {
    risks.push(
      "Callable — issuer may redeem early if rates fall, capping upside.",
    );
  }
  if (
    bond.issuerCategory === "MFI" ||
    bond.issuerCategory === "TIER3_NBFC"
  ) {
    risks.push(
      "Issuer category is cyclically exposed — MFI/lower-tier NBFC books are sensitive to monsoon, employment, and regulatory cycles.",
    );
  }
  if (bond.taxable) {
    risks.push(
      "Coupon income is fully taxable at slab rate — post-tax yield significantly lower for higher tax brackets.",
    );
  }
  return risks;
}
