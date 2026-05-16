"use client";
import { useTerminal } from "@/context/TerminalContext";
import { Screen } from "@/types";
import clsx from "clsx";
import { BONDS } from "@/lib/data/bonds";

const FN_KEYS: { key: string; screen: Screen; label: string }[] = [
  { key: "F1", screen: "SCAN", label: "SCAN" },
  { key: "F2", screen: "BOND", label: "BOND" },
  { key: "F3", screen: "COMPARE", label: "COMPARE" },
  { key: "F4", screen: "FDEQ", label: "FD-EQ" },
];

export function FunctionBar() {
  const { currentScreen, setScreen, compareList, selectedBondId } = useTerminal();
  const bond = BONDS.find((b) => b.id === selectedBondId);

  return (
    <div className="h-9 border-b border-border-primary bg-bg-secondary flex items-center px-2 gap-1 shrink-0">
      {FN_KEYS.map((f) => {
        const disabled = f.screen === "BOND" && !selectedBondId;
        const active = currentScreen === f.screen;
        return (
          <button
            key={f.key}
            disabled={disabled}
            onClick={() => setScreen(f.screen)}
            className={clsx(
              "h-7 px-2 text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-none",
              active
                ? "bg-accent-amber text-black"
                : disabled
                  ? "border border-border-secondary text-text-muted cursor-not-allowed"
                  : "border border-accent-amber-dim text-accent-amber hover:bg-accent-amber-dim hover:text-black",
            )}
          >
            <span className="opacity-70">{f.key}</span>
            <span>{f.label}</span>
          </button>
        );
      })}
      <span className="text-border-accent mx-2">┃</span>
      <button
        onClick={() => setScreen("HELP")}
        className={clsx(
          "h-7 px-2 text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1.5",
          currentScreen === "HELP"
            ? "bg-accent-amber text-black"
            : "border border-accent-amber-dim text-accent-amber hover:bg-accent-amber-dim hover:text-black",
        )}
      >
        <span className="opacity-70">F8</span>
        <span>HELP</span>
      </button>
      <span className="text-border-accent mx-2">┃</span>
      <div className="flex-1 text-[10px] text-text-tertiary uppercase tracking-wider overflow-hidden whitespace-nowrap">
        {currentScreen === "SCAN" && `${BONDS.length} BONDS LOADED · UNIVERSE: INDIAN RETAIL CORPORATE`}
        {currentScreen === "BOND" && bond && `${bond.issuer} · ${bond.isin}`}
        {currentScreen === "COMPARE" && `COMPARE LIST: ${compareList.length}/4 BONDS`}
        {currentScreen === "FDEQ" && `FD EQUIVALENCE CALCULATOR`}
        {currentScreen === "HELP" && `KEYBOARD SHORTCUTS & METHODOLOGY`}
      </div>
      <span className="text-[10px] text-text-tertiary uppercase tracking-wider">
        CMD+K SEARCH
      </span>
    </div>
  );
}
