import Image from "next/image";
import Reveal from "@/components/Reveal";

const items = [
  {
    emoji: "📚",
    title: "Dezenas de caso reais discutidos:",
    text: "Aprenda a raciocinar e conduzir casos do complexo ao simples no dia a dia.",
    image: "/corc/dezenas-de-casos.webp",
  },
  {
    emoji: "🤝",
    title: "Comunidade Exclusiva:",
    text: "Um local com centenas de alunos para discutir os casos do dia a dia.",
    image: "/corc/comunidade-whatsapp.webp",
  },
  {
    emoji: "🫀",
    title: "Introdução Geral à Medicina:",
    text: "O coração do CORC. Onde você aprende a base lógica e filosófica que sustenta todo o seu raciocínio.",
    image: "",
    custom: "intro",
  },
  {
    emoji: "🛤️",
    title: "Trilha de estudos:",
    text: "Percursos de estudo organizados para guiar seu aprendizado com lógica e progressão.",
    image: "/corc/trilhas-com-capa.webp",
    ratio: "aspect-[676/440]",
  },
];

const aulasIntro = [
  { src: "/corc/intro-aula-1.webp", alt: "Aula 1: O que é ser médico?" },
  { src: "/corc/intro-aula-2.webp", alt: "Aula 2: Princípios Gerais do Tratamento" },
  { src: "/corc/intro-aula-3.webp", alt: "Aula 3: O que é doença?" },
  { src: "/corc/intro-aula-4.webp", alt: "Aula 4: Fundamentos da Anamnese" },
];

/** Banner do bônus: cartão dourado com as capas das aulas + chamada do curso. */
function IntroBanner() {
  return (
    <div className="mb-1 flex flex-col gap-3 overflow-hidden rounded-xl bg-primary p-3 sm:flex-row sm:items-stretch sm:gap-4 sm:p-4">
      <div className="rounded-lg bg-gradient-to-b from-[#e0a43a] to-[#a6720f] p-3 sm:w-[52%] sm:shrink-0">
        <p className="mb-2.5 text-center font-serif text-[0.8rem] leading-tight text-secondary sm:text-sm">
          <em className="font-bold text-primary">Bônus:</em> Curso de
          <br />
          Introdução Geral à Medicina
        </p>
        <div className="grid grid-cols-2 gap-2">
          {aulasIntro.map((a) => (
            <Image
              key={a.src}
              src={a.src}
              alt={a.alt}
              width={414}
              height={246}
              sizes="(min-width:640px) 150px, 40vw"
              className="h-auto w-full rounded-md"
            />
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-lg bg-secondary/[0.06] px-4 py-3 text-center sm:text-left">
        <p className="font-serif text-lg font-bold leading-snug text-accent sm:text-xl">
          Curso de Introdução Geral à Medicina
        </p>
        <p className="font-serif text-sm font-light leading-snug text-secondary/90 sm:text-base">
          A alma para aproveitar ao máximo o CORC.
        </p>
      </div>
    </div>
  );
}

export default function WhatsIncluded() {
  return (
    <section className="section-light py-12 lg:py-28 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto text-center mb-8 lg:mb-16">
        <h2 className="font-serif font-bold text-primary text-xl sm:text-2xl lg:text-[2.6rem] leading-snug text-balance max-w-5xl mx-auto">
          Veja o que você irá receber ao aproveitar essa oportunidade do CORC:
        </h2>
        <div className="w-10 h-px bg-accent mx-auto mt-5 lg:mt-6 lg:w-12" />
      </div>

      <div className="max-w-2xl mx-auto flex flex-col gap-4 lg:gap-6 mb-8 lg:mb-14">
        {items.map((item) => (
          <Reveal
            key={item.title}
            className="rounded-2xl border border-primary/10 bg-white/60 shadow-lg shadow-primary/5 p-4 lg:p-6 flex flex-col gap-3 text-left"
          >
            {"custom" in item ? (
              <IntroBanner />
            ) : (
              <div className={`relative ${"ratio" in item ? item.ratio : "aspect-video"} bg-primary overflow-hidden rounded-xl mb-1`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width:720px) 624px, 90vw"
                  className="object-cover"
                />
              </div>
            )}
            <h3 className="font-serif font-bold text-primary text-base lg:text-xl leading-snug">
              <span aria-hidden className="mr-2">{item.emoji}</span>
              {item.title}
            </h3>
            <p className="font-serif font-light text-primary/65 text-sm lg:text-base leading-relaxed text-pretty">
              {item.text}
            </p>
          </Reveal>
        ))}
      </div>

      <p className="font-serif font-bold text-accent text-sm sm:text-base lg:text-lg text-center text-pretty max-w-2xl mx-auto">
        Além de material de apoio, participações ao vivo e benefícios no blog.
      </p>
    </section>
  );
}
