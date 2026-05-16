"use client";
import { useMemo, useState } from "react";
import { BONDS } from "@/lib/data/bonds";
import { MarketSummary } from "./MarketSummary";
import { FilterPanel, FilterState, DEFAULT_FILTERS } from "./FilterPanel";
import { BondTable } from "./BondTable";
import { computeVerdict } from "@/lib/calculations/verdict";
import { Search, X } from "lucide-react";

function inTenureBucket(months: number, bucket: FilterState["tenureBucket"]) {
  switch (bucket) {
    case "ALL":
      return true;
    case "1Y":
      return months <= 12;
    case "2Y":
      return months > 12 && months <= 24;
    case "3Y":
      return months > 24 && months <= 36;
    case "5Y+":
      return months > 36;
  }
}

export function ScanScreen() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BONDS.filter((b) => {
      if (q) {
        const haystack = [
          b.issuer,
          b.isin,
          b.id,
          b.rating,
          b.platform,
          b.issuerCategory,
          ...b.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.ratings.length && !filters.ratings.includes(b.rating))
        return false;
      if (!inTenureBucket(b.tenureMonths, filters.tenureBucket)) return false;
      if (filters.securedOnly && !b.secured) return false;
      if (b.liquidityScore < filters.minLiquidity) return false;
      if (b.ytm < filters.minYTM) return false;
      if (filters.verdicts.length) {
        const v = computeVerdict(b).rating;
        if (!filters.verdicts.includes(v)) return false;
      }
      return true;
    });
  }, [filters, query]);

  return (
    <div className="p-2 space-y-0">
      <div className="border border-border-primary bg-bg-secondary flex items-center px-3 h-10 mb-2">
        <Search size={13} className="text-text-tertiary" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="SEARCH ISSUER · ISIN · BOND ID · RATING · TAG · PLATFORM…"
          className="flex-1 bg-transparent px-3 text-[12px] focus:outline-none placeholder:text-text-muted tracking-wider"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="text-text-tertiary hover:text-accent-amber"
            title="Clear"
          >
            <X size={13} />
          </button>
        )}
        <span className="text-[10px] text-text-tertiary uppercase tracking-wider ml-3 tabular-nums">
          {filtered.length} / {BONDS.length} BONDS
        </span>
      </div>
      <MarketSummary />
      <FilterPanel
        filters={filters}
        setFilters={setFilters}
        resultCount={filtered.length}
      />
      <BondTable bonds={filtered} />
    </div>
  );
}
