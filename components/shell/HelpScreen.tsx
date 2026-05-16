import { SectionHeader } from "@/components/common/SectionHeader";

export function HelpScreen() {
  return (
    <div className="p-3 max-w-4xl">
      <SectionHeader title="KEYBOARD SHORTCUTS" />
      <div className="border border-border-primary divide-y divide-border-secondary text-[11px]">
        {[
          ["F1", "Switch to SCAN"],
          ["F2", "Switch to BOND (when bond selected)"],
          ["F3", "Switch to COMPARE"],
          ["F4", "Switch to FD-EQUIVALENCE"],
          ["F8", "Open this HELP screen"],
          ["⌘ / Ctrl + K", "Open command palette"],
          ["Esc", "Close command palette"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center px-3 py-2">
            <span className="text-accent-amber font-semibold w-32">{k}</span>
            <span className="text-text-secondary">{v}</span>
          </div>
        ))}
      </div>

      <SectionHeader title="METHODOLOGY" />
      <div className="border border-border-primary p-4 text-[12px] font-sans leading-relaxed text-text-secondary space-y-3">
        <div>
          <span className="text-accent-amber font-semibold uppercase tracking-wider text-[10px]">
            Fair value
          </span>
          <p>
            Each bond&apos;s fair YTM is computed as the prevailing G-Sec yield
            at its tenure plus a typical credit spread for its rating. The fair
            price is the present value of cashflows discounted at that fair
            YTM. Market price above fair = overvalued; below = undervalued.
          </p>
        </div>
        <div>
          <span className="text-accent-amber font-semibold uppercase tracking-wider text-[10px]">
            Credit spread
          </span>
          <p>
            Computed as YTM minus interpolated G-Sec yield at matching tenure.
            Typical spreads by rating are derived from CRISIL / ICRA observed
            secondary-market data: AAA ~70 bps, AA ~180 bps, A ~440 bps, BBB
            ~780 bps. A bond is &ldquo;CHEAP&rdquo; if its actual spread is &gt;15% wider
            than typical.
          </p>
        </div>
        <div>
          <span className="text-accent-amber font-semibold uppercase tracking-wider text-[10px]">
            Risk-adjusted yield
          </span>
          <p>
            YTM minus annualised expected loss, where expected loss = cumulative
            default probability (interpolated from CRISIL historical study) ×
            loss-given-default. LGD assumption: 40% for secured bonds, 60% for
            unsecured.
          </p>
        </div>
        <div>
          <span className="text-accent-amber font-semibold uppercase tracking-wider text-[10px]">
            FD equivalence
          </span>
          <p>
            The risk-adjusted YTM is directly comparable to the best
            DICGC-insured FD at the matching tenure. The difference in basis
            points (positive = bond wins; negative = FD wins) is the credit
            premium you&apos;re collecting (or giving up) for accepting the
            issuer&apos;s default risk.
          </p>
        </div>
        <div>
          <span className="text-accent-amber font-semibold uppercase tracking-wider text-[10px]">
            Verdict score
          </span>
          <p>
            Composite 0&ndash;100 score combining fair-value premium/discount,
            credit-spread richness, FD outperformance, liquidity, security and
            callability. BUY ≥75, ACCUMULATE 60&ndash;74, HOLD 40&ndash;59, AVOID
            &lt;40.
          </p>
        </div>
      </div>

      <SectionHeader title="DATA & DISCLAIMERS" />
      <div className="border border-border-primary p-4 text-[11px] font-sans text-text-tertiary leading-relaxed">
        Bond data is illustrative and modelled on what is typically listed on
        Indian retail bond platforms (Wint Wealth, IndiaBonds, GoldenPi,
        BondsKart). YTMs, prices, and ratings are static snapshots and may not
        reflect live market conditions. FD rates are sampled from public
        websites of the respective banks. G-Sec yields are illustrative end-of-day
        levels.{" "}
        <span className="text-status-negative font-semibold uppercase tracking-wider">
          Nothing in this terminal is investment advice.
        </span>{" "}
        Built by Anurag Mohanan as an analytical portfolio piece.
      </div>
    </div>
  );
}
