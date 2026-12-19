"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  "/konabil/Konabil-mockup-1080x1080.jpg",
  "/mytoli/img_branding_01.webp",
  "/procrecer/procrecer-1.jpg",
  "/social-media/img4.png",
  "/konabil/Konabil-mockup-1920x1080-2.jpg",
];

const easeOut = [0.22, 1, 0.36, 1] as const;

type Card = {
  src: string;
  baseRotate: number;
  baseX: number;
  baseY: number;
  w: string;
  bg: string;
};

const initialCards: Card[] = [
  { src: galleryImages[0], baseRotate: -24, baseX: -18, baseY: 4,  w: "w-[78vw] max-w-[340px] md:max-w-none md:w-[460px] lg:w-[520px]", bg: "#111111" },
  { src: galleryImages[1], baseRotate: -12, baseX: -8,  baseY: -2, w: "w-[78vw] max-w-[340px] md:max-w-none md:w-[480px] lg:w-[540px]", bg: "#F2E6A0" },
  { src: galleryImages[4], baseRotate: 4,   baseX: 4,   baseY: -6, w: "w-[78vw] max-w-[340px] md:max-w-none md:w-[480px] lg:w-[540px]", bg: "#8F8573" },
  { src: galleryImages[3], baseRotate: 15,  baseX: 12,  baseY: 6,  w: "w-[78vw] max-w-[340px] md:max-w-none md:w-[470px] lg:w-[530px]", bg: "#F2E6A0" },
  { src: galleryImages[2], baseRotate: 7,   baseX: 0,   baseY: 0,  w: "w-[82vw] max-w-[355px] md:max-w-none md:w-[500px] lg:w-[560px]", bg: "#F5F5F2" },
];

const heroDescription =
  "Linaje® es un estudio de diseño que construye marcas y experiencias digitales a través de movimiento, claridad y oficio atemporal. Trabajamos online, globalmente.";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const [hovered, setHovered] = useState(false);
  // Orden dinámico del mazo para el efecto de barajeo
  const [deckOrder, setDeckOrder] = useState([0, 1, 2, 3, 4]);
  const [isShuffling, setIsShuffling] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  // Efecto mago: rota el orden de las cartas del mazo
  const triggerShuffle = () => {
    if (isShuffling) return;
    setIsShuffling(true);

    // Pasa la carta de abajo al frente con animación fluida
    setDeckOrder((prev) => {
      const next = [...prev];
      const last = next.pop()!;
      next.unshift(last);
      return next;
    });

    setTimeout(() => setIsShuffling(false), 450);
  };

  // GSAP ScrollTrigger: fluidez parallax al bajar por el Hero
  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.1, // inercia suave vinculada al scroll
        },
      });

      // El mazo se eleva ligeramente y se abre al hacer scroll
      tl.to(
        collageRef.current,
        {
          y: -90,
          scale: 0.94,
          ease: "none",
        },
        0
      );

      // La tipografía gigante baja y se suaviza dando profundidad
      tl.to(
        titleRef.current,
        {
          y: 65,
          opacity: 0.85,
          ease: "none",
        },
        0
      );
    },
    { scope: sectionRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = collageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseEnter = () => {
    setHovered(true);
    triggerShuffle();
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  const words = heroDescription.split(" ");

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-[100svh] bg-[#F5F5F2] text-[#111111] overflow-hidden pt-28 md:pt-28 flex flex-col justify-between"
    >
      {/* Texto descriptivo con fade-in por palabra */}
      <div className="relative z-20 px-4 md:px-8 w-full">
        <p className="max-w-[320px] md:max-w-[430px] text-sm sm:text-base md:text-[18px] lg:text-[19px] leading-[1.45] text-[#111111] font-medium flex flex-wrap gap-x-[0.28em]">
          {words.map((word, i) => (
            <span key={i} className="overflow-hidden inline-block">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  ease: easeOut,
                  delay: 0.08 + i * 0.032,
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </p>
      </div>

      {/* Collage central interactivo con efecto mago/barajeo */}
     <div
  ref={collageRef}
  className="relative md:absolute md:inset-0 flex items-center justify-center z-10 pointer-events-auto my-2 md:my-0 will-change-transform"
  onMouseMove={handleMouseMove}
  onMouseEnter={handleMouseEnter}
  onMouseLeave={handleMouseLeave}
>
  <a
  href="#trabajos"
  aria-label="Ver trabajos"
  className={`relative flex items-center justify-center w-full h-[410px] sm:h-[440px] md:w-[640px] md:h-[620px] md:translate-y-[8%] ${
    hovered ? "md:cursor-none" : "cursor-pointer"
  }`}
>
          {initialCards.map((card, i) => {
            // Posición actual en el mazo según deckOrder (0 = fondo, 4 = frente)
            const slotIndex = deckOrder.indexOf(i);
            const slot = initialCards[slotIndex];
            const isFront = slotIndex === initialCards.length - 1;
            const offset = slotIndex - 2;

            return (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: 120,
                  x: "0%",
                  rotate: 0,
                  scale: 0.85,
                }}
                animate={{
                  opacity: 1,
                  scale: hovered && isFront ? 1.04 : 1,
                  x: hovered
                    ? `${slot.baseX + offset * 10}%`
                    : `${slot.baseX}%`,
                  y: hovered
                    ? `${slot.baseY + (slotIndex % 2 === 0 ? -5 : 5)}%`
                    : `${slot.baseY}%`,
                  rotate: hovered ? slot.baseRotate * 1.15 : slot.baseRotate,
                }}
                transition={{
                  type: "spring",
                  stiffness: 210,
                  damping: 22,
                  mass: 0.85,
                  opacity: { duration: 0.5, ease: easeOut, delay: 0.07 * i },
                }}
                style={{
                  backgroundColor: card.bg,
                  zIndex: slotIndex + 1,
                }}
                className={`absolute ${card.w} aspect-[4/4.3] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.14)] will-change-transform`}
              >
                <img
                  src={card.src}
                  alt={`Trabajo ${i + 1}`}
                  className="w-full h-full object-cover select-none"
                  draggable={false}
                />
              </motion.div>
            );
          })}

          {/* Cursor magnético en desktop (se encoge a un punto chico al salir) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.18 }}
            animate={{
              opacity: hovered ? 1 : 0,
              scale: hovered ? 1 : 0.18,
            }}
            transition={{ duration: 0.28, ease: easeOut }}
            style={{ x: springX, y: springY }}
            className="hidden md:flex absolute z-20 w-20 h-20 rounded-full bg-[#111111] text-[#F5F5F2] items-center justify-center pointer-events-none shadow-2xl"
          >
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.18 }}
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </motion.svg>
          </motion.div>
        </a>
      </div>

      {/* Tipografía gigante abajo + Año/Ciudad */}
      <div
  ref={titleRef}
  className="relative z-0 flex items-end justify-between w-full px-3 md:px-6 pb-2 md:pb-3 pointer-events-none select-none will-change-transform"
>
        <motion.h1
    initial={{ opacity: 0, y: 100 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: easeOut, delay: 0.3 }}
    className="font-bold tracking-tighter text-[20vw] md:text-[17.8vw] leading-[0.9] md:leading-[0.76] text-[#111111] whitespace-nowrap md:-mb-[1.2vw]"
  >
    LINAJE®
  </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut, delay: 0.45 }}
          className="hidden md:flex flex-col items-end text-right shrink-0 pb-2"
        >
          <p className="text-xl lg:text-2xl font-bold tracking-tight text-[#111111]">
            © 2018–26
          </p>
          <p className="text-xs font-medium uppercase tracking-wide text-black/45 mt-1">
            Santiago, CL
          </p>
        </motion.div>
      </div>
    </section>
  );
}