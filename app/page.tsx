"use client";
import { useTerminal } from "@/context/TerminalContext";
import { TerminalHeader } from "@/components/shell/TerminalHeader";
import { FunctionBar } from "@/components/shell/FunctionBar";
import { StatusBar } from "@/components/shell/StatusBar";
import { KeyboardHandler } from "@/components/shell/KeyboardHandler";
import { CommandPalette } from "@/components/shell/CommandPalette";
import { HelpScreen } from "@/components/shell/HelpScreen";
import { ScanScreen } from "@/components/scan/ScanScreen";
import { BondScreen } from "@/components/bond/BondScreen";
import { CompareScreen } from "@/components/compare/CompareScreen";
import { FDEqScreen } from "@/components/fdeq/FDEqScreen";

export default function Home() {
  const { currentScreen } = useTerminal();
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-bg-primary">
      <KeyboardHandler />
      <CommandPalette />
      <TerminalHeader />
      <FunctionBar />
      <main className="flex-1 overflow-y-auto">
        {currentScreen === "SCAN" && <ScanScreen />}
        {currentScreen === "BOND" && <BondScreen />}
        {currentScreen === "COMPARE" && <CompareScreen />}
        {currentScreen === "FDEQ" && <FDEqScreen />}
        {currentScreen === "HELP" && <HelpScreen />}
      </main>
      <div className="h-5 border-t border-border-secondary px-2 flex items-center text-[9px] text-text-muted uppercase tracking-wider shrink-0">
        NOT INVESTMENT ADVICE · HYPOTHETICAL ANALYTICAL FRAMEWORK · DATA IS
        ILLUSTRATIVE · BUILT BY ANURAG MOHANAN
      </div>
      <StatusBar />
    </div>
  );
}
