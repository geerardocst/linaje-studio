"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type WordConfig = {
  text: string;
  // Desplazamiento inicial en desktop (px/vw desde donde llega la palabra)
  fromX: number;
  fromY: number;
};

const headlineWords: WordConfig[] = [
  { text: "Linaje®", fromX: -260, fromY: -120 },
  { text: "une", fromX: -80, fromY: -180 },
  { text: "ideas", fromX: 120, fromY: -140 },
  { text: "y", fromX: 220, fromY: -90 },
  { text: "diseño", fromX: 320, fromY: 160 },
  { text: "para", fromX: -300, fromY: 60 },
  { text: "convertir", fromX: -140, fromY: 180 },
  { text: "la", fromX: 40, fromY: 220 },
  { text: "imaginación", fromX: 180, fromY: -220 },
  { text: "en", fromX: -180, fromY: 140 },
  { text: "claridad", fromX: 240, fromY: 80 },
  { text: "y", fromX: -90, fromY: -150 },
  { text: "la", fromX: 140, fromY: 200 },
  { text: "conexión", fromX: -260, fromY: 190 },
  { text: "en", fromX: 90, fromY: -160 },
  { text: "resultados.", fromX: 280, fromY: 170 },
];

export default function QuienesSomos() {
  const sectionRef = useRef<HTMLElement>(null);

  // Vinculado al scroll para el efecto disperso -> centro en desktop
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  return (
    <section
      ref={sectionRef}
      id="estudio"
      className="relative w-full bg-[#FFFFFF] text-[#111111] py-24 md:py-36 px-5 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* TITULAR MOBILE: limpio, directo y legible (sin efecto disperso) */}
        <h2 className="md:hidden text-[10vw] leading-[1.06] font-bold tracking-tight text-[#111111] mb-12">
          Linaje® une ideas y diseño para convertir la imaginación en claridad y
          la conexión en resultados.
        </h2>

        {/* TITULAR DESKTOP: palabras entrando desde afuera hacia el centro al hacer scroll */}
        <div className="hidden md:block mb-24 lg:mb-28">
          <h2 className="text-[4.6vw] lg:text-[4.4vw] xl:text-[64px] leading-[1.08] font-bold tracking-[-0.03em] text-[#111111] text-left md:pl-[8%] lg:pl-[12%] flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]">
            {headlineWords.map((word, index) => (
              <AnimatedWord
                key={index}
                word={word}
                progress={scrollYProgress}
              />
            ))}
          </h2>
        </div>

        {/* Dos párrafos editoriales alineados a la izquierda con aire a la derecha (como Möbius) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="md:pl-[18%] lg:pl-[22%] max-w-[780px] space-y-6 text-sm sm:text-base md:text-[17px] leading-[1.65] text-[#111111]/85 font-normal"
        >
          <p>
            En Linaje® mantenemos nuestro proceso claro, colaborativo y
            enfocado. Diseñamos marcas, tiendas online y experiencias digitales
            para mejorar la presencia de tu negocio, aumentar la confianza de
            tus clientes y potenciar la conversión. Nada se agrega sin motivo y
            nada esencial se queda atrás.
          </p>

          <p>
            Nuestra forma de trabajar es directa. Elegimos ser un equipo
            pequeño para mantener un trato abierto y honesto en cada decisión.
            El diálogo es constante, exploramos cada idea desde distintos
            ángulos y refinamos juntos hasta lograr un sistema pensado para
            funcionar hoy y perdurar más allá de las tendencias.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function AnimatedWord({
  word,
  progress,
}: {
  word: WordConfig;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  // De disperso (0) a encajado en su lugar (0.85)
  const x = useTransform(progress, [0, 0.88], [word.fromX, 0]);
  const y = useTransform(progress, [0, 0.88], [word.fromY, 0]);
  const opacity = useTransform(progress, [0, 0.45], [0.25, 1]);

  return (
    <motion.span
      style={{ x, y, opacity }}
      className="inline-block will-change-transform"
    >
      {word.text}
    </motion.span>
  );
}