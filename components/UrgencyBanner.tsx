import { TriangleAlert } from "lucide-react";

/** Faixa vermelha fixa no topo com o aviso de leitura. */
export default function UrgencyBanner() {
  return (
    <div className="sticky top-0 z-50 bg-[#e8301f] text-white shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
      <p className="mx-auto flex max-w-4xl items-center justify-center gap-1.5 px-4 py-2.5 text-center font-sans text-[0.68rem] font-bold uppercase tracking-wide sm:text-sm">
        <TriangleAlert className="h-4 w-4 shrink-0 text-[#ffd84a]" strokeWidth={2.5} aria-hidden />
        Importante: leia essa página
      </p>
    </div>
  );
}
