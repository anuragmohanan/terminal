"use client";
import { Rating, Verdict } from "@/types";
import clsx from "clsx";

export interface FilterState {
  ratings: Rating[];
  tenureBucket: "ALL" | "1Y" | "2Y" | "3Y" | "5Y+";
  verdicts: Verdict[];
  securedOnly: boolean;
  minLiquidity: number;
  minYTM: number;
}

export const DEFAULT_FILTERS: FilterState = {
  ratings: [],
  tenureBucket: "ALL",
  verdicts: [],
  securedOnly: false,
  minLiquidity: 1,
  minYTM: 0,
};

const RATINGS: Rating[] = ["AAA", "AA+", "AA", "AA-", "A+", "A", "A-", "BBB+", "BBB"];
const TENURES: FilterState["tenureBucket"][] = ["ALL", "1Y", "2Y", "3Y", "5Y+"];
const VERDICTS: Verdict[] = ["BUY", "ACCUMULATE", "HOLD", "AVOID"];

interface Props {
  filters: FilterState;
  setFilters: (f: FilterState) => void;
  resultCount: number;
}

export function FilterPanel({ filters, setFilters, resultCount }: Props) {
  function toggleRating(r: Rating) {
    setFilters({
      ...filters,
      ratings: filters.ratings.includes(r)
        ? filters.ratings.filter((x) => x !== r)
        : [...filters.ratings, r],
    });
  }
  function toggleVerdict(v: Verdict) {
    setFilters({
      ...filters,
      verdicts: filters.verdicts.includes(v)
        ? filters.verdicts.filter((x) => x !== v)
        : [...filters.verdicts, v],
    });
  }

  return (
    <div className="border-y border-border-primary py-2 px-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] mb-px">
      <FilterGroup label="RATING">
        {RATINGS.map((r) => (
          <Chip
            key={r}
            active={filters.ratings.includes(r)}
            onClick={() => toggleRating(r)}
          >
            {r}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup label="TENURE">
        {TENURES.map((t) => (
          <Chip
            key={t}
            active={filters.tenureBucket === t}
            onClick={() => setFilters({ ...filters, tenureBucket: t })}
          >
            {t}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup label="VERDICT">
        {VERDICTS.map((v) => (
          <Chip
            key={v}
            active={filters.verdicts.includes(v)}
            onClick={() => toggleVerdict(v)}
          >
            {v}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup label="YTM ≥">
        <input
          type="number"
          step={0.5}
          value={filters.minYTM}
          onChange={(e) =>
            setFilters({ ...filters, minYTM: parseFloat(e.target.value) || 0 })
          }
          className="h-6 w-16 border border-border-accent px-1.5 text-[11px] focus:outline-none focus:border-accent-amber tabular-nums"
        />
      </FilterGroup>

      <FilterGroup label="LIQ ≥">
        {[1, 2, 3, 4, 5].map((n) => (
          <Chip
            key={n}
            active={filters.minLiquidity === n}
            onClick={() => setFilters({ ...filters, minLiquidity: n })}
          >
            {n}
          </Chip>
        ))}
      </FilterGroup>

      <Chip
        active={filters.securedOnly}
        onClick={() =>
          setFilters({ ...filters, securedOnly: !filters.securedOnly })
        }
      >
        SECURED ONLY
      </Chip>

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={() => setFilters(DEFAULT_FILTERS)}
          className="h-6 px-2 text-[10px] uppercase tracking-wider border border-border-accent text-text-secondary hover:border-accent-amber hover:text-accent-amber"
        >
          RESET
        </button>
        <span className="text-text-tertiary text-[10px] uppercase tracking-wider">
          {resultCount} RESULTS
        </span>
      </div>
    </div>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] text-text-tertiary uppercase tracking-wider mr-1">
        {label}
      </span>
      {children}
    </div>
  );
}

function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "h-6 px-1.5 text-[10px] uppercase tracking-wider border font-semibold",
        active
          ? "bg-accent-amber border-accent-amber text-black"
          : "border-border-accent text-text-secondary hover:border-accent-amber hover:text-accent-amber",
      )}
    >
      {children}
    </button>
  );
}
