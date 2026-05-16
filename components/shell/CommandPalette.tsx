"use client";
import { useTerminal } from "@/context/TerminalContext";
import { BONDS } from "@/lib/data/bonds";
import { useEffect, useRef, useState, useMemo } from "react";
import { Screen } from "@/types";

interface Command {
  id: string;
  label: string;
  hint: string;
  action: () => void;
  group: string;
}

export function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    goToBond,
    setScreen,
  } = useTerminal();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [commandOpen]);

  const commands: Command[] = useMemo(() => {
    const cmds: Command[] = [];
    cmds.push(
      {
        id: "go-scan",
        label: "Go to SCAN",
        hint: "F1",
        group: "Navigate",
        action: () => {
          setScreen("SCAN");
          setCommandOpen(false);
        },
      },
      {
        id: "go-compare",
        label: "Go to COMPARE",
        hint: "F3",
        group: "Navigate",
        action: () => {
          setScreen("COMPARE");
          setCommandOpen(false);
        },
      },
      {
        id: "go-fdeq",
        label: "Go to FD-EQUIVALENCE",
        hint: "F4",
        group: "Navigate",
        action: () => {
          setScreen("FDEQ");
          setCommandOpen(false);
        },
      },
      {
        id: "go-help",
        label: "Go to HELP",
        hint: "F8",
        group: "Navigate",
        action: () => {
          setScreen("HELP");
          setCommandOpen(false);
        },
      },
    );
    BONDS.forEach((b) => {
      cmds.push({
        id: b.id,
        label: `${b.issuer} · ${b.rating} · ${b.ytm.toFixed(2)}% · ${b.tenureMonths}M`,
        hint: b.isin,
        group: "Bond",
        action: () => {
          goToBond(b.id);
          setCommandOpen(false);
        },
      });
    });
    return cmds;
  }, [goToBond, setScreen, setCommandOpen]);

  const filtered = useMemo(() => {
    if (!query) return commands.slice(0, 12);
    const q = query.toLowerCase();
    return commands
      .filter(
        (c) =>
          c.label.toLowerCase().includes(q) ||
          c.hint.toLowerCase().includes(q),
      )
      .slice(0, 20);
  }, [commands, query]);

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIdx]?.action();
    } else if (e.key === "Escape") {
      setCommandOpen(false);
    }
  }

  if (!commandOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center pt-24"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-[600px] max-w-[90vw] bg-bg-primary border border-accent-amber"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={onKey}
          placeholder="Search bonds, issuers, commands..."
          className="w-full bg-transparent border-b border-border-primary px-3 py-3 text-[13px] focus:outline-none placeholder:text-text-muted"
        />
        <div className="max-h-[400px] overflow-y-auto">
          {filtered.map((c, i) => (
            <div
              key={c.id}
              onClick={() => c.action()}
              onMouseEnter={() => setActiveIdx(i)}
              className={
                "px-3 py-2 cursor-pointer flex items-center justify-between text-[11px] " +
                (i === activeIdx
                  ? "bg-bg-elevated border-l-2 border-accent-amber"
                  : "border-l-2 border-transparent")
              }
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[9px] uppercase tracking-wider text-text-muted w-12">
                  {c.group}
                </span>
                <span className="text-text-primary truncate">{c.label}</span>
              </div>
              <span className="text-[10px] text-text-tertiary ml-2 shrink-0">
                {c.hint}
              </span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center text-text-tertiary py-6 text-[11px]">
              NO MATCHES
            </div>
          )}
        </div>
        <div className="px-3 py-1.5 border-t border-border-primary text-[10px] uppercase tracking-wider text-text-muted flex justify-between">
          <span>↑↓ NAVIGATE · ↵ SELECT · ESC CLOSE</span>
          <span>{filtered.length} RESULTS</span>
        </div>
      </div>
    </div>
  );
}
