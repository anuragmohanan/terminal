"use client";
import { Bond } from "@/types";
import { BONDS } from "@/lib/data/bonds";
import { G_SEC_CURVE } from "@/lib/data/g-sec-curve";
import { calculateFairValue } from "@/lib/calculations/fair-value";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  BarChart,
  Bar,
} from "recharts";

const axisProps = {
  stroke: "#525252",
  tick: { fill: "#a3a3a3", fontSize: 10, fontFamily: "var(--font-mono)" },
  tickLine: { stroke: "#404040" },
  axisLine: { stroke: "#404040" },
};

const tooltipStyle = {
  background: "#000000",
  border: "1px solid #ff8c00",
  fontSize: 11,
  fontFamily: "var(--font-mono)",
  borderRadius: 0,
};

interface Props {
  bond: Bond;
}

export function BondCharts({ bond }: Props) {
  const fv = calculateFairValue(bond);

  const universe = BONDS.filter((b) => b.id !== bond.id).map((b) => ({
    tenure: b.tenureMonths,
    yieldPct: b.ytm,
    name: b.issuer.split(" ").slice(0, 2).join(" "),
    rating: b.rating,
  }));
  const current = [
    {
      tenure: bond.tenureMonths,
      yieldPct: bond.ytm,
      name: bond.issuer.split(" ").slice(0, 2).join(" "),
      rating: bond.rating,
    },
  ];
  const gSecPoints = G_SEC_CURVE.map((p) => ({
    tenure: p.tenureMonths,
    yieldPct: p.yield,
  }));

  const periodsPerYear =
    bond.paymentFrequency === "MONTHLY"
      ? 12
      : bond.paymentFrequency === "QUARTERLY"
        ? 4
        : bond.paymentFrequency === "SEMI_ANNUAL"
          ? 2
          : 1;
  const totalPeriods = Math.max(
    1,
    Math.round((bond.tenureMonths / 12) * periodsPerYear),
  );
  const couponPerPeriod = (bond.coupon / 100 / periodsPerYear) * bond.faceValue;
  const cashflows: { period: string; coupon: number; principal: number }[] = [];
  for (let p = 1; p <= totalPeriods; p++) {
    cashflows.push({
      period: `P${p}`,
      coupon: Math.round(couponPerPeriod * 100) / 100,
      principal: p === totalPeriods ? bond.faceValue : 0,
    });
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-2">
      <div className="border border-border-primary p-3 h-64">
        <div className="text-[10px] uppercase tracking-wider text-text-tertiary mb-2">
          YIELD POSITIONING · YTM vs TENURE
        </div>
        <ResponsiveContainer width="100%" height="85%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="2 2" stroke="#262626" />
            <XAxis
              dataKey="tenure"
              type="number"
              domain={[0, 130]}
              unit="m"
              {...axisProps}
            />
            <YAxis
              dataKey="yieldPct"
              type="number"
              domain={[6, 14]}
              unit="%"
              {...axisProps}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              labelStyle={{ color: "#ff8c00" }}
              cursor={{ stroke: "#ff8c00", strokeDasharray: "2 2" }}
              formatter={(v: unknown, n: unknown) => [Number(v).toFixed(2), String(n)]}
            />
            <Scatter
              data={gSecPoints}
              line={{ stroke: "#525252", strokeDasharray: "4 4" }}
              lineType="joint"
              shape="circle"
              fill="#525252"
              name="G-Sec"
              isAnimationActive={false}
            />
            <Scatter
              data={universe}
              fill="#525252"
              shape="circle"
              name="Universe"
              isAnimationActive={false}
            />
            <Scatter
              data={current}
              fill="#ff8c00"
              shape="circle"
              name="THIS BOND"
              isAnimationActive={false}
            />
            <ReferenceLine
              y={fv.fairYTM}
              stroke="#00c853"
              strokeDasharray="4 2"
              label={{
                value: `FAIR ${fv.fairYTM.toFixed(2)}%`,
                fill: "#00c853",
                fontSize: 9,
                position: "right",
              }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="border border-border-primary p-3 h-64">
        <div className="text-[10px] uppercase tracking-wider text-text-tertiary mb-2">
          EXPECTED CASHFLOWS · {bond.paymentFrequency} · {bond.tenureMonths}M
        </div>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={cashflows}>
            <CartesianGrid strokeDasharray="2 2" stroke="#262626" />
            <XAxis dataKey="period" {...axisProps} />
            <YAxis {...axisProps} />
            <Tooltip
              contentStyle={tooltipStyle}
              labelStyle={{ color: "#ff8c00" }}
              cursor={{ fill: "rgba(255,140,0,0.07)" }}
            />
            <Bar
              dataKey="coupon"
              stackId="a"
              fill="#ff8c00"
              isAnimationActive={false}
            />
            <Bar
              dataKey="principal"
              stackId="a"
              fill="#cc7000"
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
