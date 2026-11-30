import Image from "next/image";
import Carousel from "@/components/Carousel";
import Reveal from "@/components/Reveal";

const slides = [
  { src: "/corc/corcs.webp", alt: "CORC 44: caso clínico de mialgia e fraqueza muscular" },
  { src: "/aulas-capas/capa-1.webp", alt: "Capa de aula do CORC" },
  { src: "/aulas-capas/capa-2.webp", alt: "Capa de aula do CORC" },
  { src: "/aulas-capas/capa-3.webp", alt: "Capa de aula do CORC" },
  { src: "/aulas-capas/capa-4.webp", alt: "Capa de aula do CORC" },
  { src: "/aulas-capas/capa-5.webp", alt: "Capa de aula do CORC" },
];

export default function Manifesto() {
  return (
    <section className="section-light pt-12 pb-14 lg:pt-20 lg:pb-28 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="font-serif font-light text-primary/50 text-[0.7rem] sm:text-xs tracking-[0.25em] uppercase mb-3 lg:mb-4 lg:text-sm">
          Do mapa à bússola
        </p>
        <h2 className="font-serif font-bold text-primary text-xl sm:text-2xl lg:text-[2.9rem] leading-[1.3] text-balance mb-5 lg:mb-6">
          O CGS é o seu <em className="text-accent not-italic">mapa de emergência</em>.
          <br className="hidden lg:block" />{" "}
          O CORC é a sua <em className="text-accent not-italic">bússola definitiva</em>.
        </h2>
        <div className="w-10 h-px bg-accent mx-auto mb-5 lg:mb-6 lg:w-12" />
        <p className="font-serif font-light text-primary/70 text-sm sm:text-base lg:text-xl leading-relaxed text-pretty max-w-2xl mx-auto">
          O CORC (Curso Online de Raciocínio Clínico) não é apenas um curso; é um
          hábito. Enquanto o CGS resolve a síndrome, o CORC forma o médico.
        </p>
      </div>

      {/* Mapa x Bússola */}
      <div className="max-w-5xl mx-auto px-6 mt-9 lg:mt-14 grid gap-4 md:grid-cols-2 lg:gap-6 text-center">
        <div className="rounded-2xl border border-primary/10 bg-primary/[0.03] p-7 lg:p-10">
          <p className="font-serif font-bold text-primary/45 text-[0.65rem] lg:text-xs tracking-[0.22em] uppercase">
            O mapa · CGS
          </p>
          <h3 className="mt-3 font-serif font-bold text-primary text-xl lg:text-2xl">Prato rápido</h3>
          <p className="mt-3 font-serif font-light text-primary/65 text-sm lg:text-base leading-relaxed text-pretty">
            Você reconhece a síndrome à beira do leito e resolve o caso.
          </p>
          <span className="mt-4 inline-block rounded-full border border-primary/20 px-3 py-1 font-serif text-[0.62rem] lg:text-xs font-bold uppercase tracking-[0.18em] text-primary/50">
            Hábito de emergência
          </span>
        </div>
        <div className="rounded-2xl border border-accent/50 bg-gradient-to-br from-accent/15 to-transparent p-7 lg:p-10 shadow-lg shadow-accent/10">
          <p className="font-serif font-bold text-accent text-[0.65rem] lg:text-xs tracking-[0.22em] uppercase">
            A bússola · CORC
          </p>
          <h3 className="mt-3 font-serif font-bold text-primary text-xl lg:text-2xl">Grande banquete</h3>
          <p className="mt-3 font-serif font-light text-primary/75 text-sm lg:text-base leading-relaxed text-pretty">
            Centenas de casos reais discutidos, comunidade de alunos e a base completa, para entender a essência de cada decisão clínica.
          </p>
          <span className="mt-4 inline-block rounded-full border border-accent/50 px-3 py-1 font-serif text-[0.62rem] lg:text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Profundidade
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-10 lg:mt-16 text-center">
        <p className="font-serif font-light text-primary/70 text-sm sm:text-base lg:text-xl leading-relaxed text-pretty max-w-2xl mx-auto">
          É a diferença entre consumir um prato rápido e participar de um grande
          banquete de conhecimento.
        </p>
      </div>

      <Reveal className="mt-14 lg:mt-24 max-w-3xl mx-auto px-6 text-center">
        <p className="font-serif font-light text-primary/50 text-[0.7rem] sm:text-xs lg:text-sm tracking-[0.25em] uppercase mb-3">
          Por dentro do CORC
        </p>
        <h3 className="font-serif font-bold text-primary text-xl sm:text-2xl lg:text-[2.2rem] leading-snug text-balance">
          Uma <em className="text-accent not-italic">prévia</em> da experiência
        </h3>
      </Reveal>

      <div className="mt-7 lg:mt-10 mb-9 lg:mb-14">
        <Carousel slides={slides} />
      </div>

      <Reveal className="max-w-4xl mx-auto px-6 text-center">
        <p className="font-serif font-light text-primary/70 text-sm sm:text-base lg:text-xl leading-relaxed text-pretty max-w-2xl mx-auto">
          Lá dentro, nós não apenas organizamos o quadro; nós vivemos a medicina
          como ela é. São centenas de casos reais discutidos in natura,
          comunidade de alunos, e a base completa que transforma um estudante
          inseguro em um médico de autoridade.
        </p>
      </Reveal>

      {/* Bastidores: a medicina como ela é */}
      <div className="max-w-5xl mx-auto px-6 mt-9 lg:mt-14 grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-5">
        <Reveal x={-40} y={20} className="group relative col-span-2 lg:row-span-2 aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden shadow-xl shadow-black/15">
          <Image src="/corc/corc-em-aula.webp" alt="Dr. Carlos Antônio Moura em aula presencial do CORC" fill sizes="(min-width:1024px) 640px, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
        </Reveal>
        <Reveal x={40} y={20} delay={0.12} className="group relative aspect-square rounded-2xl overflow-hidden shadow-xl shadow-black/15">
          <Image src="/corc/raciocinio-no-quadro.webp" alt="Raciocínio no quadro" fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
        </Reveal>
        <Reveal x={40} y={20} delay={0.24} className="group relative aspect-square rounded-2xl overflow-hidden shadow-xl shadow-black/15">
          <Image src="/corc/introducao-geral-medicina.webp" alt="Dr. Carlos Antônio Moura explicando" fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover object-top scale-[1.35] origin-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.45]" />
        </Reveal>
      </div>
    </section>
  );
}
