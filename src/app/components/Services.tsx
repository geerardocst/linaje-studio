"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const pillarsData = [
  {
    id: "01",
    title: "Brand Strategy & Identity System",
    summary: "Construimos los cimientos de autoridad para que el negocio no comunique por 'accidente'.",
    subServices: [
      { name: "Brand Strategy & Messaging", text: "Define el propósito y tono antes de publicar; evita subir contenido aleatorio." },
      { name: "Visual Identity & Brand System", text: "Reglas gráficas que comunican autoridad y el nivel de precios que el negocio pretende cobrar." },
      { name: "Design System & Governance", text: "Librería centralizada para que la marca sea consistente a medida que el negocio escala." }
    ]
  },
  {
    id: "02",
    title: "Digital Experience & Conversion",
    summary: "Estructuramos ecosistemas digitales diseñados para guiar al usuario hacia la compra.",
    subServices: [
      { name: "UI / UX Design", text: "Ecosistemas web y apps intuitivas que facilitan el aterrizaje desde redes sociales." },
      { name: "Conversion Rate Optimization (CRO)", text: "Optimización de embudos basada en datos para guiar al usuario hacia el cierre." },
      { name: "Digital Product Design", text: "Prototipos SAAS o herramientas web priorizando la usabilidad y el valor real." }
    ]
  },
  {
    id: "03",
    title: "Strategic Content & Social Media",
    summary: "Producción audiovisual y feed con intención comercial y alto valor percibido.",
    subServices: [
      { name: "Social Media & Feed Design", text: "Plantillas y estética que comunica orden y profesionalismo desde el primer segundo." },
      { name: "Video Concept & Reels Direction", text: "Guiones con hooks y ritmo para retener la atención con intención comercial real." },
      { name: "Motion Graphics & Video Editing", text: "Efectos y subtítulos estratégicos que elevan drásticamente el valor percibido." },
      { name: "Corporate & Sales Collateral", text: "Componentes visuales para pauta y propuestas comerciales de alto impacto." }
    ]
  }
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // ESCUCHA DEL EVENTO DESDE EL HERO
  useEffect(() => {
    const handleOpenPillar = (e: Event) => {
      const customEvent = e as CustomEvent<{ index: number }>;
      if (customEvent.detail && typeof customEvent.detail.index === 'number') {
        setActiveIndex(customEvent.detail.index);
      }
    };

    window.addEventListener("openPillar", handleOpenPillar);
    return () => {
      window.removeEventListener("openPillar", handleOpenPillar);
    };
  }, []);

  return (
    // Agregamos id="servicios" para que funcione el scrollIntoView del Hero
    <section id="servicios" className="w-full bg-black text-white py-32 px-6 md:px-12 border-t border-white/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
        
        <div className="md:col-span-5 relative">
          <div className="md:sticky md:top-40">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              Nuestra <br /> <span className="text-[#CCFF00]">Expertise.</span>
            </h2>
            <p className="mt-6 text-zinc-400 text-lg max-w-sm">
              Haz clic en cada pilar para descubrir cómo transformamos la comunicación en una herramienta de venta estratégica.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col">
          {pillarsData.map((pillar, index) => {
            const isActive = activeIndex === index;
            return (
              <div 
                key={pillar.id} 
                className={`group border-b border-white/10 py-10 first:pt-0 last:border-0 cursor-pointer`}
                onClick={() => setActiveIndex(isActive ? null : index)}
              >
                <div className="flex justify-between items-center gap-6">
                  <div className="flex gap-4 md:gap-6 items-baseline">
                    <span className={`font-bold text-sm tracking-widest ${isActive ? 'text-[#CCFF00]' : 'text-zinc-600'}`}>{pillar.id}.</span>
                    <h3 className={`text-2xl md:text-4xl font-bold uppercase transition-colors ${isActive ? 'text-[#CCFF00]' : 'text-white'}`}>{pillar.title}</h3>
                  </div>
                  <motion.div animate={{ rotate: isActive ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={32} className={isActive ? 'text-[#CCFF00]' : 'text-zinc-600'} />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {isActive && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: "circOut" }}>
                      <div className="flex flex-col gap-8 mt-10 md:pl-[3.25rem]">
                        {pillar.subServices.map((sub, i) => (
                          <div key={i} className="flex flex-col gap-2 border-l-2 border-[#CCFF00]/30 pl-6">
                            <h4 className="text-white text-lg font-bold uppercase">{sub.name}</h4>
                            <p className="text-zinc-400 text-base md:text-lg">{sub.text}</p>
                          </div>
                        ))}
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