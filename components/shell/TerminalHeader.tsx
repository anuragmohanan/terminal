"use client";
import { useEffect, useState } from "react";
import { Search, Settings } from "lucide-react";

export function TerminalHeader() {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="h-12 border-b border-border-primary bg-bg-primary flex items-center px-3 gap-4 shrink-0">
      <div className="flex items-center gap-2.5">
        <div className="h-7 w-7 bg-accent-amber flex items-center justify-center">
          <span className="text-black text-[14px] font-black tracking-tighter leading-none">
            T
          </span>
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-accent-amber text-[13px] tracking-[0.2em] font-bold uppercase">
            Terminal
          </span>
          <span className="text-text-tertiary text-[8px] tracking-[0.25em] uppercase mt-0.5">
            Bond Intelligence · IN
          </span>
        </div>
      </div>
      <span className="text-text-muted text-[10px] uppercase tracking-wider hidden md:inline">
        BUILD 1.0.0 · IN-SAMPLE DATA · NOT INVESTMENT ADVICE
      </span>
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-text-tertiary">G-SEC 10Y</span>
          <span className="text-text-primary font-semibold">7.15%</span>
          <span className="text-status-positive">▲ 0.02</span>
          <span className="text-text-muted">AS OF 18:45 IST</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center border border-border-accent px-2 h-7">
          <Search size={11} className="text-text-tertiary" />
          <input
            placeholder="ISIN / ISSUER / TICKER"
            className="bg-transparent text-[11px] pl-2 w-44 placeholder:text-text-muted focus:outline-none"
          />
        </div>
        <div className="text-[11px] text-text-secondary font-mono tabular-nums px-2 border border-border-accent h-7 flex items-center">
          {time}
        </div>
        <button className="h-7 w-7 border border-border-accent flex items-center justify-center hover:border-accent-amber">
          <Settings size={12} className="text-text-tertiary" />
        </button>
      </div>
    </div>
  );
}
