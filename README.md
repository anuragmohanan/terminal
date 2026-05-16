# BIT — Bond Intelligence Terminal

A Bloomberg-style analytical terminal for Indian retail corporate bonds. Tells you whether the AA-rated 11% bond on Wint Wealth is actually a steal, a fair deal, or a trap — and shows its math.

> **Not investment advice.** Hypothetical analytical framework. Data is illustrative. Built as an analytics portfolio piece by Anurag Mohanan.

## The thesis

Retail bond investors in India see "AA rated, 11% YTM" and have to guess whether that's fair. Platforms don't tell you the credit-spread-adjusted fair value, the risk-adjusted yield after expected default loss, or how the bond compares to a DICGC-insured FD at the same tenure. BIT does all three.

## Live features

- **SCAN** — sortable, filterable grid of 40 Indian retail corporate bonds with rating, YTM, credit spread, fair-value premium/discount, liquidity, verdict (BUY / ACCUMULATE / HOLD / AVOID) and a 0-100 composite score.
- **BOND** — deep-dive for any bond: 12-cell metrics grid, yield-positioning scatter against the universe + G-Sec curve, cashflow waterfall, issuer profile (AUM / CRAR / NPA / promoters), auto-generated thesis, key risks, and a verdict card with numbered reasoning.
- **COMPARE** — side-by-side comparison of up to 4 bonds with per-metric winner highlighting.
- **FD-EQ** — FD-equivalence calculator. Given an investment amount, tenure, and risk tolerance, returns the bonds whose risk-adjusted yield meaningfully outperforms the best DICGC-insured FD, plus a breakeven-default chart.

## Methodology

| Concept | What it does |
|---|---|
| **Fair value** | Each bond's fair YTM = G-Sec curve (interpolated at tenure) + typical credit spread for the rating bucket. Fair price = PV of cashflows discounted at fair YTM. |
| **Credit spread valuation** | Actual spread vs. typical spread per rating. >15% wider = CHEAP; >15% tighter = EXPENSIVE. |
| **Risk-adjusted YTM** | YTM − annualised expected loss, where expected loss = cumulative default probability (CRISIL historical) × LGD (40% secured, 60% unsecured). |
| **FD equivalence** | Risk-adjusted YTM compared head-to-head with the best DICGC-insured FD at matching tenure. The bps gap is the credit premium you are being paid (or giving up). |
| **Verdict score** | Composite 0–100 from fair-value, spread, FD comparison, liquidity, security and callability. BUY ≥75, ACCUMULATE 60–74, HOLD 40–59, AVOID <40. |

Default-probability inputs are drawn from published CRISIL annual default-study cumulative rates. G-Sec yields are illustrative end-of-day levels. FD rates are sampled from public bank websites.

## Tech stack

- Next.js 14 (App Router) · TypeScript · Tailwind CSS
- Recharts (positioning scatter, cashflow waterfall, breakeven chart)
- Lucide icons · JetBrains Mono + Inter

All data is static JSON. All computation is client-side, pure-functional, in `lib/calculations/`.

## Running locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Project layout

```
app/                  Next.js shell, layout, page
components/
  shell/              TerminalHeader, FunctionBar, StatusBar, CommandPalette, HelpScreen, KeyboardHandler
  scan/               ScanScreen, MarketSummary, FilterPanel, BondTable
  bond/               BondScreen, BondCharts
  compare/            CompareScreen
  fdeq/               FDEqScreen
  common/             DataCell, StatusPill, SectionHeader
lib/
  data/               bonds, issuers, fd-rates, g-sec-curve, default-rates
  calculations/       ytm, credit-spread, fair-value, risk-adjusted-return, fd-equivalence, verdict
  formatters.ts
context/              TerminalContext (screen + selected bond + compare list)
types/                shared TS types
```

## Keyboard shortcuts

| Key | Action |
|---|---|
| `F1` | SCAN |
| `F2` | BOND (when one is selected) |
| `F3` | COMPARE |
| `F4` | FD-EQUIVALENCE |
| `F8` | HELP |
| `⌘/Ctrl + K` | Command palette |
| `Esc` | Close palette |

## Limitations

- Bond / FD / G-Sec data is a static snapshot — does not reflect live market. To make it live, swap `lib/data/bonds.ts` for an API client; the calculation engine is data-source-agnostic.
- Default-probability assumptions are bucket-averages, not issuer-specific.
- No tax-treatment toggle; coupons modelled as fully taxable at slab.

## Author

Anurag Mohanan — Product & Analytics. Built as a portfolio piece for Analytics PM roles at Indian investment fintechs.
