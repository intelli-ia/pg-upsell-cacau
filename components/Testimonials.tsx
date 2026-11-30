import Image from "next/image";

type Depoimento = {
  autor: string;
  subtitulo?: string;
  texto: string[];
  imagem?: { src: string; alt: string };
};

// Depoimentos reais do CORC (mesmos usados na página oficial do curso).
const depoimentos: Depoimento[] = [
  {
    autor: "Alfredo Júlio Gonzaga Urbilon",
    subtitulo: "Médico reumatologista · Preceptor de Residência de Clínica Médica",
    texto: ["O CORC mudou a minha vida… Eu me tornei preceptor de residência de clínica médica por causa do CORC."],
  },
  {
    autor: "Nathalie Guerreiro",
    texto: [
      "Ele não entrega respostas prontas. Ele vai construindo o caso, levantando hipóteses, conduzindo o pensamento, e isso faz com que a gente realmente se envolva e aprenda de forma mais profunda.",
      "Não é só sobre aprender medicina, é sobre aprender a pensar como médico, com mais segurança, mais clareza e mais consciência diante do paciente.",
    ],
  },
  {
    autor: "Rayssa Valandro Garcia",
    texto: [
      "Como ex-residente de Clínica Médica do Irmã Dulce, posso dizer, sem dúvidas, que Cacau é uma das pessoas que melhor sabe fazer raciocínio clínico. Com maestria e sem rodeios.",
      "Cacau consegue transformar casos complexos em algo lógico, quase óbvio (depois que ele explica, claro).",
    ],
    imagem: { src: "/corc/rayssa-valandro.webp", alt: "Depoimento de Rayssa Valandro Garcia" },
  },
  {
    autor: "Marllus",
    subtitulo: "R1 de Clínica Médica — UNIFESP",
    texto: [
      "Sinto falta de uma visão prática, de mundo real, daquele mestre que traz experiência na fala, com dicas clínicas e visões perspicazes que só o tempo traz. Daí, encontro esse recurso no CORC.",
    ],
  },
  {
    autor: "Jener Sapia",
    subtitulo: "Médico com 40 anos de formado",
    texto: [
      "Poucas vezes nesses 40 anos de prática vi alguém com tanta cultura médica, repertório clínico e rapidez de raciocínio como o Cacau.",
      "Pra quem ainda não está no CORC, não sabe o que está perdendo.",
    ],
  },
  {
    autor: "Murilo Bahia",
    texto: [
      "Estou indo para o ciclo clínico agora, se eu aprender 5% do que Cacau tem a ensinar, tenho certeza que serei um médico 500% melhor.",
      "É um complemento mais que essencial, é necessário.",
    ],
  },
  {
    autor: "Rosenbert Júnior",
    texto: [
      "As discussões de casos são excepcionais porque faz você pensar, não apenas decorar. Você aprende a desenvolver um raciocínio clínico que te permite chegar às respostas por conta própria.",
    ],
  },
  {
    autor: "Flávia Bessa",
    texto: [
      "É no raciocínio no quadro que começam a se formar como que ‘gavetas cerebrais médicas’. E aos poucos o raciocínio clínico é ordenado em categorias fisiopatológicas.",
    ],
  },
  {
    autor: "Gustavo Araújo",
    texto: [
      "No CORC temos contato com muito mais síndromes e diferenciais, que abrem a cabeça num nível insano. Cacau sabe muita clínica médica e tem uma didática excelente.",
    ],
  },
];

const byName = (n: string) => depoimentos.find((d) => d.autor.startsWith(n))!;
// Três colunas equilibradas no desktop; no celular seguem em fila única.
const colunas = [
  ["Alfredo", "Nathalie", "Flávia"],
  ["Rayssa", "Marllus"],
  ["Murilo", "Rosenbert", "Jener"],
].map((c) => c.map(byName));

export default function Testimonials() {
  return (
    <section className="section-dark py-12 lg:py-24 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-serif font-light text-secondary/50 text-[0.7rem] sm:text-xs tracking-[0.25em] uppercase text-center mb-3 lg:mb-4 lg:text-sm">
          Depoimentos
        </p>

        <h2 className="font-serif font-bold text-secondary text-xl sm:text-2xl lg:text-[2.9rem] leading-snug text-balance text-center max-w-3xl mx-auto mb-3 lg:mb-5">
          Quem participa,{" "}
          <em className="text-accent not-italic">não volta atrás</em>.
        </h2>
        <p className="font-serif font-light text-secondary/60 text-sm lg:text-lg text-center mb-8 lg:mb-14">
          Por isso que recebemos diversos depoimentos das pessoas que participam:
        </p>

        {/* Mobile: um embaixo do outro. Desktop: mural em 3 colunas. */}
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:items-start">
          {colunas.map((col, ci) => (
            <div key={ci} className="contents lg:flex lg:flex-col lg:gap-6">
          {col.map((d) => (
            <figure
              key={d.autor}
              className="break-inside-avoid rounded-2xl border border-secondary/15 bg-secondary/[0.03] p-6 lg:p-7 flex flex-col gap-4 shadow-lg shadow-black/20"
            >
              <div className="flex gap-1" aria-hidden>
                {Array.from({ length: 5 }).map((_, si) => (
                  <span key={si} className="text-accent text-xs lg:text-sm">★</span>
                ))}
              </div>
              <blockquote className="flex flex-col gap-3 font-serif font-light text-secondary/85 text-sm lg:text-base leading-relaxed text-pretty italic">
                {d.texto.map((p) => (
                  <p key={p}>&ldquo;{p}&rdquo;</p>
                ))}
              </blockquote>
              {d.imagem && (
                <Image
                  src={d.imagem.src}
                  alt={d.imagem.alt}
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-xl"
                />
              )}
              <figcaption className="border-t border-secondary/15 pt-4">
                <p className="font-serif font-bold text-secondary text-xs lg:text-sm">{d.autor}</p>
                {d.subtitulo && (
                  <p className="font-serif font-light text-secondary/50 text-[0.7rem] lg:text-xs mt-0.5">
                    {d.subtitulo}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
