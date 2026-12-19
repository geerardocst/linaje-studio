"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ServiceItem = {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
};

const servicesData: ServiceItem[] = [
  {
    number: "01.",
    title: "MARCA E IDENTIDAD VISUAL",
    description:
      "Construimos sistemas de identidad que dan claridad, carácter y distinción a tu negocio para que tus clientes te reconozcan y confíen desde el primer segundo.",
    deliverables: [
      "Estrategia de marca",
      "Diseño de logotipo e isotipo",
      "Sistema tipográfico y paleta de color",
      "Manual de identidad visual",
      "Aplicaciones y piezas base",
    ],
  },
  {
    number: "02.",
    title: "SITIOS WEB Y EXPERIENCIA DIGITAL",
    description:
      "Diseñamos sitios web y tiendas online intuitivas, rápidas y pensadas para convertir visitas en clientes reales en cualquier dispositivo.",
    deliverables: [
      "Diseño web a medida",
      "Tiendas online (E-commerce)",
      "Diseño de interfaz y experiencia de usuario",
      "Animaciones e interacciones fluidas",
      "Adaptación total a móviles",
    ],
  },
  {
    number: "03.",
    title: "CONTENIDO PARA REDES SOCIALES",
    description:
      "Creamos dirección de arte y piezas estratégicas para detener el scroll, comunicar tu propuesta de valor y mantener una presencia coherente todo el mes.",
    deliverables: [
      "Dirección de arte y línea gráfica",
      "Diseño de publicaciones y carruseles",
      "Piezas en movimiento y video corto",
      "Plantillas editables para tu equipo",
      "Calendario visual estratégico",
    ],
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="servicios"
      className="relative w-full bg-[#FFFFFF] text-[#111111] py-24 md:py-36 px-5 md:px-10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Columna Izquierda: Título con barra verde lima */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="lg:col-span-5 lg:sticky lg:top-28"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.98] text-[#111111]">
            <span className="block mb-1">NUESTRAS</span>
            <span className="inline-block bg-[#CCFF00] text-[#111111] px-2.5 py-0.5 mb-1">
              ÁREAS DE
            </span>
            <br />
            <span className="inline-block bg-[#CCFF00] text-[#111111] px-2.5 py-0.5">
              TRABAJO.
            </span>
          </h2>

          <p className="mt-6 max-w-sm text-sm sm:text-base leading-relaxed text-[#111111]/70">
            Haz clic en cada pilar para descubrir cómo transformamos la
            comunicación en una herramienta de venta estratégica.
          </p>
        </motion.div>

        {/* Columna Derecha: Acordeón minimalista */}
        <div className="lg:col-span-7 border-t border-black/15">
          {servicesData.map((service, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={service.number}
                className="border-b border-black/15"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full py-7 md:py-9 flex items-start justify-between gap-4 text-left group cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span className="text-xs md:text-sm font-bold text-black/40 tabular-nums shrink-0">
                      {service.number}
                    </span>
                    <h3
                      className={`text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-[1.05] transition-colors ${
                        isOpen
                          ? "text-[#111111]"
                          : "text-[#111111]/85 group-hover:text-[#111111]"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Flecha animada */}
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.35, ease: easeOut }}
                    className={`mt-2 w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#CCFF00] text-[#111111]"
                        : "bg-transparent text-[#111111]/50 group-hover:text-[#111111]"
                    }`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: easeOut }}
                      className="overflow-hidden"
                    >
                      <div className="pl-9 md:pl-12 pb-8 md:pb-10 pr-4 space-y-5">
                        <p className="text-sm sm:text-base leading-relaxed text-[#111111]/75 max-w-xl">
                          {service.description}
                        </p>

                        <ul className="flex flex-wrap gap-2 pt-1">
                          {service.deliverables.map((item, i) => (
                            <li
                              key={i}
                              className="text-xs font-semibold text-[#111111] bg-[#F5F5F2] border border-black/10 px-3.5 py-1.5 rounded-full"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}