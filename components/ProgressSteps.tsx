import { Check } from "lucide-react";

const steps = [
  { n: "01", label: "Passo 1:", name: "Grandes Síndromes", status: "Concluído", state: "done" },
  { n: "02", label: "Passo 2:", name: "Upgrade Vital", status: "Em andamento...", state: "current" },
  { n: "03", label: "Passo 3:", name: "Compra concluída!", status: "", state: "next" },
] as const;

/** Aviso em vermelho + 3 passos em caixas lado a lado, abaixo da faixa de urgência. */
export default function ProgressSteps() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 text-center sm:px-6 lg:pt-12">
      <p className="mx-auto max-w-xl font-serif text-[0.85rem] leading-relaxed text-pretty text-[#ff5a47] lg:max-w-2xl lg:text-base">
        <strong className="font-bold">Sua compra ainda não está completa…</strong>{" "}
        <span className="font-light">
          Você não vai mais ver essa página, então por favor, leia com atenção cada palavra, é{" "}
        </span>
        <strong className="font-bold">realmente muito importante</strong>
      </p>

      <ol className="mt-5 grid grid-cols-3 overflow-hidden rounded-xl border-2 border-secondary/25 lg:mt-7">
        {steps.map((s, i) => (
          <li
            key={s.n}
            aria-current={s.state === "current" ? "step" : undefined}
            className={`flex flex-col items-center justify-center gap-1 px-1.5 py-3 leading-tight sm:px-3 sm:py-4 ${
              i > 0 ? "border-l-2 border-secondary/25" : ""
            } ${
              s.state === "current"
                ? "bg-accent/15 shadow-[inset_0_0_0_1px_rgba(229,159,20,0.55)]"
                : "bg-secondary/[0.04]"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full font-serif text-[0.55rem] font-bold sm:h-6 sm:w-6 sm:text-[0.65rem] ${
                s.state === "done"
                  ? "bg-accent text-primary"
                  : s.state === "current"
                  ? "border border-accent text-accent"
                  : "border border-secondary/25 text-secondary/40"
              }`}
            >
              {s.state === "done" ? <Check className="h-3 w-3" strokeWidth={3} /> : s.n}
            </span>
            <span
              className={`font-serif text-[0.68rem] sm:text-base ${
                s.state === "next" ? "text-secondary/45" : "text-secondary"
              }`}
            >
              <strong className="font-bold">{s.label}</strong> {s.name}
            </span>
            <span
              className={`font-serif text-[0.5rem] font-light uppercase tracking-[0.08em] sm:text-[0.65rem] sm:tracking-[0.14em] ${
                s.state === "next" ? "text-secondary/35" : "text-accent"
              }`}
            >
              {s.status}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
