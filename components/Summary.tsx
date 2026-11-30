import Image from "next/image";
import { ChevronRight, Zap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import Reveal from "@/components/Reveal";
import { OFFER } from "@/lib/offer";

const trust = [
  {
    label: "Compra 100% segura",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    label: "15 dias de garantia",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    label: "Parcelamento sem juros",
    icon: (
      <>
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <path d="M1 10h22" />
      </>
    ),
  },
];

export default function Summary() {
  return (
    <section id="preco" className="section-dark py-14 lg:py-28 px-5 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <Reveal className="text-center mb-8 lg:mb-12">
          <p className="font-serif font-bold text-accent text-[0.65rem] sm:text-xs lg:text-sm tracking-[0.25em] uppercase mb-4">
            Oferta exclusiva de aluno CGS
          </p>
          <h2 className="font-serif font-bold text-secondary text-xl sm:text-2xl lg:text-[2.4rem] leading-snug text-balance max-w-3xl mx-auto">
            Como você já é aluno do CGS, eu decidi fazer algo{" "}
            <em className="text-accent not-italic">inédito</em> para acelerar sua formação.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <BorderRotate
            className="overflow-hidden"
            backgroundColor="#1a1a1a"
            borderWidth={1}
            borderRadius={28}
            animationSpeed={6}
          >
            <div className="p-5 sm:p-8 lg:p-12">
              {/* Imagem + selo do cashback */}
              <div className="relative mb-7 lg:mb-10 aspect-[16/8] rounded-2xl overflow-hidden">
                <Image
                  src="/Computador.webp"
                  alt="Aula do CORC na plataforma"
                  fill
                  sizes="(min-width:1024px) 800px, 90vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 lg:top-4 lg:left-4 inline-flex items-center gap-1.5 rounded-full bg-accent text-primary font-serif font-black text-xs lg:text-sm tracking-wide px-3.5 py-1.5 shadow-lg shadow-accent/30">
                  <Sparkles className="h-3.5 w-3.5" />
                  {OFFER.cashback} DE CASHBACK
                </span>
              </div>

              <div className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
                {/* Valores */}
                <div className="text-center md:text-left">
                  <p className="font-serif font-light text-secondary/55 text-xs lg:text-sm tracking-[0.15em] uppercase">
                    O CORC custa hoje
                  </p>
                  <p className="mt-1 font-serif font-light text-secondary/40 text-xl lg:text-2xl line-through decoration-accent/60">
                    {OFFER.fullPrice}
                  </p>

                  <p className="mt-5 font-serif font-bold text-accent text-lg lg:text-2xl leading-snug text-balance">
                    {OFFER.cashback} de Cashback
                    <span className="block font-light text-secondary/75 text-sm lg:text-base mt-1">
                      sobre o valor que você acabou de investir.
                    </span>
                  </p>

                  <div className="my-6 h-px w-10 bg-accent/50 mx-auto md:mx-0" />

                  <p className="font-serif font-light text-secondary/55 text-xs lg:text-sm tracking-[0.15em] uppercase">
                    Você destrava por apenas
                  </p>
                  <div className="mt-2 flex items-baseline justify-center gap-1.5 md:justify-start">
                    <span className="font-serif font-bold text-secondary text-xl lg:text-2xl">R$</span>
                    <span className="font-serif font-black text-accent text-6xl lg:text-[5.5rem] leading-none tracking-tighter">
                      {OFFER.price}
                    </span>
                    <span className="font-serif font-bold text-secondary/70 text-lg lg:text-2xl">{OFFER.priceCents}</span>
                  </div>
                  <p className="mt-3 font-serif font-light text-secondary/55 text-xs lg:text-sm">
                    ou em 12x de <strong className="font-bold text-secondary/85">{OFFER.installments}</strong>
                  </p>
                </div>

                {/* Ação */}
                <div className="flex flex-col gap-4">
                  <Button size="lg" className="w-full group px-6 py-4 text-[10px] text-center leading-snug tracking-[0.1em] lg:py-5 lg:text-xs rounded-xl" asChild>
                    <a href={OFFER.checkoutUrl} target="_blank" rel="noopener">
                      Quero o upgrade com {OFFER.cashback} de cashback
                      <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <a
                    href="#"
                    className="text-center font-serif font-light text-secondary/40 text-xs lg:text-sm underline underline-offset-4 hover:text-secondary/70 transition-colors"
                  >
                    Prefiro perder o cashback
                  </a>

                  <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-serif text-[0.68rem] lg:text-xs text-accent">
                      <Zap className="h-3 w-3" /> Acesso imediato
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-serif text-[0.68rem] lg:text-xs text-accent">
                      <Sparkles className="h-3 w-3" /> Oferta única desta página
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 lg:mt-10 pt-6 lg:pt-8 border-t border-secondary/10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8">
                {trust.map((t) => (
                  <div key={t.label} className="flex items-center gap-2 text-secondary/45">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0">
                      {t.icon}
                    </svg>
                    <span className="font-serif font-light text-[0.7rem] lg:text-xs">{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </BorderRotate>
        </Reveal>

        <div id="offer-end-sentinel" />
      </div>
    </section>
  );
}
