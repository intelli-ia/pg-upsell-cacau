import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import Reveal from "@/components/Reveal";
import { OFFER } from "@/lib/offer";

export default function Summary() {
  return (
    <section id="preco" className="section-dark py-14 lg:py-28 px-5 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <Reveal>
          <BorderRotate
            className="overflow-hidden"
            backgroundColor="#1a1a1a"
            borderWidth={1}
            borderRadius={28}
            animationSpeed={6}
          >
            <div className="p-6 sm:p-10 lg:p-14 text-center">
              <p className="font-serif font-light text-secondary/80 text-base lg:text-xl leading-relaxed text-pretty">
                O CORC custa hoje <strong className="font-bold text-secondary">{OFFER.fullPrice}</strong>.
              </p>

              <p className="mt-4 font-serif font-light text-secondary/80 text-base lg:text-xl leading-relaxed text-pretty">
                Mas, como você já é aluno do CGS, eu decidi fazer algo inédito para acelerar sua formação:
              </p>

              <p className="mt-5 font-serif font-bold text-secondary text-lg lg:text-2xl leading-snug text-pretty">
                Vou te dar <span className="text-accent">{OFFER.cashback} de Cashback</span> sobre o valor que você
                acabou de investir.
              </p>

              {/* Imagem de apoio ao texto acima */}
              <div className="relative my-7 lg:my-10 aspect-[16/8] rounded-2xl overflow-hidden">
                <Image
                  src="/Computador.webp"
                  alt="Aula do CORC na plataforma"
                  fill
                  sizes="(min-width:1024px) 640px, 90vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
              </div>

              <p className="font-serif font-light text-secondary/80 text-base lg:text-xl leading-relaxed text-pretty">
                Isso significa que, em vez de pagar o preço cheio, você vai destravar a formação completa por apenas:
              </p>

              <div className="mt-5 flex items-baseline justify-center gap-1.5">
                <span className="font-serif font-bold text-secondary text-xl lg:text-2xl">R$</span>
                <span className="font-serif font-black text-accent text-6xl lg:text-[5.5rem] leading-none tracking-tighter">
                  {OFFER.price}
                </span>
                <span className="font-serif font-bold text-secondary/70 text-lg lg:text-2xl">{OFFER.priceCents}</span>
              </div>
              <p className="mt-3 font-serif font-light text-secondary/60 text-sm lg:text-base">
                (Ou em 12x de <strong className="font-bold text-secondary/85">{OFFER.installments}</strong>)
              </p>

              <div className="mt-8 flex flex-col gap-4 lg:mt-10">
                <Button size="lg" className="w-full group px-6 py-4 text-[10px] text-center leading-snug tracking-[0.1em] lg:py-5 lg:text-xs rounded-xl" asChild>
                  <a href={OFFER.checkoutUrl} target="_blank" rel="noopener">
                    Quero o upgrade com {OFFER.cashback} de cashback
                    <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <a
                  href={OFFER.declineUrl}
                  target="_blank"
                  rel="noopener"
                  className="text-center font-serif font-normal text-secondary/75 text-[0.8rem] lg:text-base underline underline-offset-4 decoration-secondary/40 hover:text-secondary transition-colors"
                >
                  Prefiro perder o cashback
                </a>
              </div>
            </div>
          </BorderRotate>
        </Reveal>

        <div id="offer-end-sentinel" />
      </div>
    </section>
  );
}
