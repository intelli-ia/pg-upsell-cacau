import Image from "next/image";
import Reveal from "@/components/Reveal";

const items = [
  {
    emoji: "📚",
    title: "Dezenas de caso reais discutidos:",
    text: "Aprenda a raciocinar e conduzir casos do complexo ao simples no dia a dia.",
    image: "/corc/raciocinio-no-quadro.webp",
  },
  {
    emoji: "🤝",
    title: "Comunidade Exclusiva:",
    text: "Um local com centenas de alunos para discutir os casos do dia a dia.",
    image: "/corc/e-muito-mais.webp",
  },
  {
    emoji: "🫀",
    title: "Introdução Geral à Medicina:",
    text: "O coração do CORC. Onde você aprende a base lógica e filosófica que sustenta todo o seu raciocínio.",
    image: "/corc/galeria-de-trilhas.webp",
  },
  {
    emoji: "🛤️",
    title: "Trilha de estudos:",
    text: "Percursos de estudo organizados para guiar seu aprendizado com lógica e progressão.",
    image: "/corc/trilhas-poster.webp",
  },
];

export default function WhatsIncluded() {
  return (
    <section className="section-light py-12 lg:py-28 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto text-center mb-8 lg:mb-16">
        <h2 className="font-serif font-bold text-primary text-xl sm:text-2xl lg:text-[2.6rem] leading-snug text-balance max-w-5xl mx-auto">
          Veja o que você irá receber ao aproveitar essa oportunidade do CORC:
        </h2>
        <div className="w-10 h-px bg-accent mx-auto mt-5 lg:mt-6 lg:w-12" />
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mb-8 lg:mb-14">
        {items.map((item, i) => (
          <Reveal
            key={item.title}
            delay={(i % 2) * 0.1}
            className="rounded-2xl border border-primary/10 bg-white/60 shadow-lg shadow-primary/5 p-4 lg:p-6 flex flex-col gap-3 text-left"
          >
            <div className="relative aspect-video bg-primary overflow-hidden rounded-xl mb-1">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width:640px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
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
