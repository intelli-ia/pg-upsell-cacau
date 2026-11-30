import { Check } from "lucide-react";

const steps = [
  { n: "01", label: "Passo 1: Grandes Síndromes", status: "Concluído", state: "done" },
  { n: "02", label: "Passo 2: Upgrade Vital", status: "Em andamento...", state: "current" },
  { n: "03", label: "Passo 3: Acesso Completo", status: "", state: "next" },
] as const;

/** Trilho de 3 segmentos: cheio, em andamento (com brilho) e vazio. */
function Track() {
  return (
    <div className="grid grid-cols-3 gap-1.5" aria-hidden>
      <span className="h-[3px] rounded-full bg-accent" />
      <span className="relative h-[3px] rounded-full bg-secondary/12 overflow-hidden">
        <span className="absolute inset-y-0 left-0 w-[58%] rounded-full bg-gradient-to-r from-accent to-[#f7bd3c]" />
        <span className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-[shimmer_2.4s_ease-in-out_infinite]" />
      </span>
      <span className="h-[3px] rounded-full bg-secondary/12" />
    </div>
  );
}

export default function ProgressSteps() {
  return (
    <header className="sticky top-0 z-50 border-b border-accent/15 bg-primary/90 backdrop-blur-xl">
      <div className="mx-auto max-w-3xl px-4 pt-3 pb-3 sm:px-5 sm:pt-4 sm:pb-3.5">
        <Track />
        <ol className="mt-2.5 grid grid-cols-3 gap-1.5 sm:mt-3">
          {steps.map((s) => (
            <li key={s.n} className="flex items-start gap-2.5">
              <span
                className={`hidden h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.6rem] font-serif font-bold sm:flex ${
                  s.state === "done"
                    ? "bg-accent text-primary"
                    : s.state === "current"
                    ? "border border-accent text-accent shadow-[0_0_0_4px_rgba(229,159,20,0.15)]"
                    : "border border-secondary/20 text-secondary/35"
                }`}
              >
                {s.state === "done" ? <Check className="h-3 w-3" strokeWidth={3} /> : s.n}
              </span>
              <span className="flex flex-col leading-tight">
                <span
                  className={`font-serif font-bold text-[0.62rem] sm:text-xs ${
                    s.state === "next" ? "text-secondary/40" : "text-secondary"
                  }`}
                >
                  {s.label}
                </span>
                {s.status && (
                  <span className="mt-0.5 font-serif font-light text-[0.55rem] tracking-[0.08em] uppercase text-accent sm:text-[0.62rem] sm:tracking-[0.14em]">
                    {s.status}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
