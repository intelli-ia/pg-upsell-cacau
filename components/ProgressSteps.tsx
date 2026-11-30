import { Check } from "lucide-react";

const steps = [
  { n: "01", label: "Grandes Síndromes", status: "Concluído", state: "done" },
  { n: "02", label: "Upgrade Vital", status: "Em andamento", state: "current" },
  { n: "03", label: "Acesso Completo", status: "Aguardando", state: "next" },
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
      <div className="mx-auto max-w-3xl px-5 pt-3 pb-3 sm:pt-4 sm:pb-3.5">
        {/* Mobile: resumo compacto */}
        <div className="mb-2.5 flex items-baseline justify-between sm:hidden">
          <p className="font-serif font-bold text-[0.62rem] tracking-[0.2em] uppercase text-accent">
            Passo 2 de 3
          </p>
          <p className="font-serif font-light text-xs text-secondary/80">
            Upgrade Vital
            <span className="text-secondary/40"> · em andamento</span>
          </p>
        </div>

        <Track />

        {/* Desktop: etapas rotuladas */}
        <ol className="mt-3 hidden sm:grid grid-cols-3 gap-1.5">
          {steps.map((s) => (
            <li key={s.n} className="flex items-center gap-2.5">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.6rem] font-serif font-bold ${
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
                  className={`font-serif font-bold text-xs ${
                    s.state === "next" ? "text-secondary/40" : "text-secondary"
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`font-serif font-light text-[0.62rem] tracking-[0.14em] uppercase ${
                    s.state === "next" ? "text-secondary/30" : "text-accent"
                  }`}
                >
                  {s.status}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
