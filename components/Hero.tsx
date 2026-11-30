import Image from "next/image";
import { OFFER } from "@/lib/offer";

const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E";

export default function Hero() {
  return (
    <section id="inicio" className="section-dark relative isolate overflow-x-clip">
      {/* Fundo liso com grão */}
      <div
        aria-hidden
        style={{ backgroundImage: `url("${GRAIN}")`, opacity: 0.05 }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-12 text-center lg:pt-20">
        {/* H1 */}
        <h1 className="font-serif font-black leading-[1.08] tracking-tight text-balance text-secondary text-[2.1rem] sm:text-5xl lg:text-[4.2rem]">
          <span className="mb-1 block bg-gradient-to-b from-[#ffd36b] via-accent to-[#b97a06] bg-clip-text pr-2 text-[1.5em] italic leading-[1.05] text-transparent lg:mb-2">
            Espera!
          </span>
          Sua formação ainda não está completa.
        </h1>

        {/* H2 */}
        <h2 className="mt-6 max-w-xl font-serif text-base font-light leading-relaxed text-pretty text-secondary/80 lg:mt-8 lg:max-w-2xl lg:text-xl">
          Você acaba de garantir o <strong className="font-bold text-secondary">CGS</strong>. Agora, eu vou te dar{" "}
          <strong className="font-black text-accent">{OFFER.cashback} de Cashback</strong> para você destravar o{" "}
          <strong className="font-bold text-secondary">CORC completo</strong> e nunca mais ter dúvidas na beira do leito.
        </h2>
      </div>

      {/* Pergunta → resposta */}
      <div className="mx-auto mt-12 max-w-6xl px-5 lg:mt-20 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-secondary/10 bg-secondary/[0.03] lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
          {/* Pergunta */}
          <div className="flex flex-col items-center gap-5 px-6 py-9 text-center sm:px-10 lg:items-start lg:gap-7 lg:px-14 lg:py-14 lg:text-left">
            <p className="font-serif text-[0.85rem] font-light leading-relaxed text-pretty text-secondary/60 lg:text-base">
              Parabéns pela sua decisão. O Grandes Síndromes vai te dar as gavetas que você precisa. Mas, deixa eu
              te fazer uma pergunta sincera:
            </p>
            <p className="font-serif text-[1.25rem] font-light italic leading-[1.4] text-balance text-secondary lg:text-[1.75rem] lg:leading-[1.38]">
              O que você vai fazer quando o paciente sair da &ldquo;Grande Síndrome&rdquo; e o caso começar a
              exigir{" "}
              <span className="font-bold text-accent">
                um raciocínio clínico profundo, passo a passo, em tempo real
              </span>
              ?
            </p>
          </div>

          {/* Resposta */}
          <div className="flex flex-col items-center justify-center border-t border-accent/25 bg-gradient-to-br from-accent/[0.16] via-accent/[0.06] to-transparent px-6 py-9 text-center sm:px-10 lg:border-l lg:border-t-0 lg:px-10 lg:py-14">
            <p className="font-serif text-lg font-light leading-snug text-balance text-secondary/90 lg:text-2xl">
              Eis aí o Curso Online de Raciocínio Clínico, o{" "}
              <span className="mt-2 block bg-gradient-to-b from-[#ffd36b] via-accent to-[#b97a06] bg-clip-text pr-3 text-[4rem] font-black italic leading-none tracking-wide text-transparent lg:text-[5.5rem]">
                CORC.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Imagem da plataforma: o notebook apoia na linha onde o fundo escuro vira creme */}
      <div className="relative mt-12 bg-[linear-gradient(to_bottom,transparent_calc(100%-3.2rem),#fffff2_calc(100%-3.2rem))] lg:mt-20 lg:bg-[linear-gradient(to_bottom,transparent_calc(100%-5.5rem),#fffff2_calc(100%-5.5rem))]">
        <div className="relative mx-auto max-w-5xl px-4">
          <div
            aria-hidden
            className="absolute inset-x-[10%] top-[8%] bottom-[30%] rounded-full bg-accent/25 blur-[90px]"
          />
          <Image
            src="/corc/area-de-membros.webp"
            alt="Plataforma do CORC em computador, tablet e celular"
            width={1600}
            height={1075}
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="relative w-full h-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>
    </section>
  );
}
