"use client";
import { useTerminal } from "@/context/TerminalContext";

export function StatusBar() {
  const { currentScreen, selectedBondId } = useTerminal();
  return (
    <div className="h-6 border-t border-border-primary bg-bg-secondary flex items-center px-2 text-[10px] text-text-muted uppercase tracking-wider shrink-0">
      <span>STATUS: CONNECTED · DATA: INTERNAL · LATENCY: 12ms</span>
      <span className="flex-1 text-center hidden md:inline">
        © 2026 BIT · BUILT BY ANURAG MOHANAN · PORTFOLIO PIECE
      </span>
      <span>
        SCREEN: {currentScreen}
        {selectedBondId && ` · ${selectedBondId}`}
      </span>
    </div>
  );
}
