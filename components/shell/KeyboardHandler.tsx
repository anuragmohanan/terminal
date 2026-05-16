"use client";
import { useEffect } from "react";
import { useTerminal } from "@/context/TerminalContext";

export function KeyboardHandler() {
  const { setScreen, setCommandOpen, selectedBondId, commandOpen } =
    useTerminal();
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen(!commandOpen);
        return;
      }
      // Don't intercept while typing in inputs (except cmd+k handled above)
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;
      if (isInput) return;
      if (e.key === "Escape") setCommandOpen(false);
      if (e.key === "F1") {
        e.preventDefault();
        setScreen("SCAN");
      }
      if (e.key === "F2" && selectedBondId) {
        e.preventDefault();
        setScreen("BOND");
      }
      if (e.key === "F3") {
        e.preventDefault();
        setScreen("COMPARE");
      }
      if (e.key === "F4") {
        e.preventDefault();
        setScreen("FDEQ");
      }
      if (e.key === "F8") {
        e.preventDefault();
        setScreen("HELP");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setScreen, setCommandOpen, selectedBondId, commandOpen]);
  return null;
}
