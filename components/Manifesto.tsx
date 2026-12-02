import Image from "next/image";
import Carousel from "@/components/Carousel";
import Reveal from "@/components/Reveal";

const slides = [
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
