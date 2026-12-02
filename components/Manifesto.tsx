import Image from "next/image";
import Carousel from "@/components/Carousel";
import Reveal from "@/components/Reveal";

/** Capa "+60 aulas": mesma linguagem das capas do CORC (fundo escuro, tipografia dourada). */
const capaAulas = (
  <div
    role="img"
    aria-label="Mais de 60 aulas no CORC"
    className="absolute inset-0 flex flex-col justify-end overflow-hidden bg-[linear-gradient(to_bottom,#262626,#161616_60%)] p-[11%]"
    style={{ containerType: "inline-size" }}
  >
    <div aria-hidden className="absolute inset-x-0 top-0 h-3/5 bg-[radial-gradient(ellipse_at_50%_0%,rgba(229,159,20,0.38),transparent_70%)]" />
    <div aria-hidden className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fffff2_1px,transparent_1px)] [background-size:14px_14px]" />
    <div className="relative font-serif text-accent">
      <p
        className="bg-gradient-to-b from-[#ffd36b] via-accent to-[#b97a06] bg-clip-text font-black leading-[0.9] tracking-tight text-transparent"
        style={{ fontSize: "46cqw" }}
      >
        +60
      </p>
      <p className="mt-[3cqw] font-bold leading-none text-accent" style={{ fontSize: "20cqw" }}>
        aulas
      </p>
      <span className="mt-[8cqw] block h-px w-[14cqw] bg-accent/70" />
      <p className="mt-[5cqw] font-light uppercase tracking-[0.18em] text-secondary/85" style={{ fontSize: "5.4cqw" }}>
        CORC
      </p>
    </div>
  </div>
);

const slides = [
  { alt: "Mais de 60 aulas no CORC", content: capaAulas },
  { src: "/corc/corcs.webp", alt: "CORC 44: caso clínico de mialgia e fraqueza muscular" },
  { src: "/aulas-capas/capa-1.webp", alt: "CORC 30: comentando as questões da prova" },
  { src: "/aulas-capas/capa-2.webp", alt: "CORC 38: mulher, 56 anos, com hiperpigmentação e alterações de marcha" },
  { src: "/aulas-capas/capa-3.webp", alt: "CORC 45: mulher, 32 anos, com sinusite e edema periorbitário" },
  { src: "/aulas-capas/capa-4.webp", alt: "CORC 52: homem, 46 anos, com dor abdominal e xantelasma" },
  { src: "/aulas-capas/capa-5.webp", alt: "CORC 31: homem, 40 anos, com lombalgia e paraplegia" },
];

export default function Manifesto() {
  return (
    <section className="section-light pt-12 pb-14 lg:pt-20 lg:pb-28 overflow-hidden">
      <Reveal className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-serif font-bold text-primary text-xl sm:text-2xl lg:text-[2.6rem] leading-[1.35] text-balance mb-5 lg:mb-7">
          O CGS é o seu <em className="text-accent not-italic">mapa de emergência</em>. O CORC (Curso Online de
          Raciocínio Clínico) é a sua <em className="text-accent not-italic">bússola definitiva</em>.
        </h2>
        <div className="w-10 h-px bg-accent mx-auto mb-5 lg:mb-7 lg:w-12" />
        <p className="font-serif font-light text-primary/70 text-sm sm:text-base lg:text-xl leading-relaxed text-pretty max-w-2xl mx-auto">
          O CORC não é apenas um curso; é um hábito. Enquanto o CGS resolve a síndrome, o CORC forma o médico. É a
          diferença entre consumir um prato rápido e participar de um grande banquete de conhecimento, onde você
          aprende não apenas o &ldquo;o que&rdquo;, mas a essência de cada decisão clínica.
        </p>
      </Reveal>

      <div className="mt-9 lg:mt-14 mb-9 lg:mb-14">
        <Carousel slides={slides} />
      </div>

      <Reveal className="max-w-4xl mx-auto px-6 text-center">
        <p className="font-serif font-light text-primary/70 text-sm sm:text-base lg:text-xl leading-relaxed text-pretty max-w-2xl mx-auto">
          Lá dentro, nós não apenas organizamos o quadro; nós vivemos a medicina como ela é. São centenas de casos
          reais discutidos in natura, comunidade de alunos, e a base completa que transforma um estudante inseguro
          em um médico de autoridade.
        </p>
      </Reveal>

      {/* Imagens: a medicina como ela é */}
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
