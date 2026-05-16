"use client";
import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { Screen } from "@/types";

interface TerminalState {
  currentScreen: Screen;
  selectedBondId: string | null;
  compareList: string[];
  setScreen: (s: Screen) => void;
  selectBond: (id: string) => void;
  goToBond: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  commandOpen: boolean;
  setCommandOpen: (b: boolean) => void;
}

const TerminalContext = createContext<TerminalState | null>(null);

export function TerminalProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<Screen>("SCAN");
  const [selectedBondId, setSelectedBondId] = useState<string | null>(null);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [commandOpen, setCommandOpen] = useState(false);

  const setScreen = useCallback((s: Screen) => setCurrentScreen(s), []);
  const selectBond = useCallback(
    (id: string) => setSelectedBondId(id),
    [],
  );
  const goToBond = useCallback((id: string) => {
    setSelectedBondId(id);
    setCurrentScreen("BOND");
  }, []);
  const toggleCompare = useCallback((id: string) => {
    setCompareList((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= 4
          ? prev
          : [...prev, id],
    );
  }, []);
  const clearCompare = useCallback(() => setCompareList([]), []);

  return (
    <TerminalContext.Provider
      value={{
        currentScreen,
        selectedBondId,
        compareList,
        setScreen,
        selectBond,
        goToBond,
        toggleCompare,
        clearCompare,
        commandOpen,
        setCommandOpen,
      }}
    >
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  const ctx = useContext(TerminalContext);
  if (!ctx) throw new Error("useTerminal must be used inside TerminalProvider");
  return ctx;
}
