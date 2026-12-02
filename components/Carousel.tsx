"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type Slide = { src?: string; alt: string; content?: ReactNode };

const AUTO_MS = 3800;

export default function Carousel({ slides }: { slides: Slide[] }) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { amount: 0.35 });
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });

  const step = useCallback(() => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + parseFloat(getComputedStyle(el!).columnGap || "16") : 0;
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      if (dir === 1 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: max, behavior: "smooth" });
      else el.scrollBy({ left: dir * step(), behavior: "smooth" });
    },
    [step],
  );

  // Avanço automático: só com o carrossel visível, sem hover/toque e sem "reduzir movimento".
  useEffect(() => {
    if (reduce || paused || !inView) return;
    const id = setInterval(() => go(1), AUTO_MS);
    return () => clearInterval(id);
  }, [reduce, paused, inView, go]);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  // Arrastar com o mouse (no toque o scroll nativo já resolve).
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current!;
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
    el.style.scrollSnapType = "none";
    el.style.cursor = "grabbing";
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 4) d.moved = true;
    trackRef.current!.scrollLeft = d.startLeft - dx;
  };
  const endDrag = () => {
    const el = trackRef.current;
    if (!el || !drag.current.active) return;
    drag.current.active = false;
    el.style.cursor = "";
    el.style.scrollSnapType = "";
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        endDrag();
      }}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="flex gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory px-6 pt-3 pb-8 cursor-grab select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:px-[max(1.5rem,calc((100vw_-_72rem)/2))] scroll-px-6 lg:scroll-px-[max(1.5rem,calc((100vw_-_72rem)/2))]"
        aria-label="Aulas do CORC"
      >
        {slides.map((s, i) => (
          <motion.div
            key={s.src ?? s.alt}
            initial={reduce ? false : { opacity: 0, y: 48, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: Math.min(i, 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -10 }}
            className="group snap-start shrink-0 basis-[68%] sm:basis-[40%] lg:basis-[23%] relative aspect-[510/800] rounded-2xl overflow-hidden shadow-xl shadow-black/20 ring-1 ring-primary/10 hover:shadow-2xl hover:shadow-accent/30 hover:ring-accent/50 transition-[box-shadow,--tw-ring-color] duration-500"
          >
            {s.content ?? (
              <Image
                src={s.src!}
                alt={s.alt}
                fill
                draggable={false}
                sizes="(min-width:1024px) 23vw, 68vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Progresso + setas */}
      <div className="mx-auto mt-1 flex max-w-xs items-center gap-4 px-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Anterior"
          className="h-10 w-10 shrink-0 rounded-full border border-primary/20 text-primary flex items-center justify-center transition-all duration-300 hover:bg-primary hover:text-secondary active:scale-90"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-primary/10" aria-hidden>
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-[#f7bd3c] transition-[width] duration-300 ease-out"
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Próximo"
          className="h-10 w-10 shrink-0 rounded-full border border-primary/20 text-primary flex items-center justify-center transition-all duration-300 hover:bg-primary hover:text-secondary active:scale-90"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
