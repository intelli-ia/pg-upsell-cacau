"use client";

import { useEffect, useState } from "react";
import { TriangleAlert } from "lucide-react";

const DURATION_MS = 15 * 60 * 1000;
const STORAGE_KEY = "corc-upsell-deadline";

const pad = (n: number) => String(n).padStart(2, "0");

/** Faixa vermelha fixa no topo com contagem regressiva (minutos e segundos). */
export default function UrgencyBanner() {
  const [left, setLeft] = useState(DURATION_MS);

  useEffect(() => {
    let deadline = Number(sessionStorage.getItem(STORAGE_KEY));
    if (!deadline || deadline < Date.now()) {
      deadline = Date.now() + DURATION_MS;
      sessionStorage.setItem(STORAGE_KEY, String(deadline));
    }
    const tick = () => setLeft(Math.max(0, deadline - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.ceil(left / 1000);
  const minutes = pad(Math.floor(total / 60));
  const seconds = pad(total % 60);

  return (
    <div
      role="timer"
      className="sticky top-0 z-50 bg-[#e8301f] text-white shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
    >
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center font-sans text-[0.68rem] font-bold uppercase tracking-wide sm:text-sm">
        <span className="inline-flex items-center gap-1.5">
          <TriangleAlert className="h-4 w-4 shrink-0 text-[#ffd84a]" strokeWidth={2.5} aria-hidden />
          Importante: essa página sairá do ar em
        </span>
        <span className="inline-flex items-center gap-2 tabular-nums">
          <span className="inline-flex items-baseline gap-1">
            <span className="text-base sm:text-lg">{minutes}</span>
            <span className="text-[0.6rem] font-semibold normal-case opacity-90 sm:text-xs">Minutes</span>
          </span>
          <span className="inline-flex items-baseline gap-1">
            <span className="text-base sm:text-lg">{seconds}</span>
            <span className="text-[0.6rem] font-semibold normal-case opacity-90 sm:text-xs">Seconds</span>
          </span>
        </span>
      </div>
    </div>
  );
}
