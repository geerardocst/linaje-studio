"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, MessageSquare } from "lucide-react";

interface DesignSystem {
  id: string;
  name: string;
  badge: string;
  startingPrice: number;
  maxSelectable: number;
  hook: string;
  baseIncludes: string[];
  selectableItems: string[];
  buttonText: string;
  isPopular: boolean;
}

const systems: DesignSystem[] = [
  {
    id: "impreso",
    name: "Sistema Impreso",
    badge: "LOCALES Y GASTRONOMÍA",
    startingPrice: 180000,
    maxSelectable: 5,
    hook: "Todo lo que tus clientes ven y tocan en tu local. Ideal para restaurantes, cafeterías y tiendas a la calle.",
    baseIncludes: [
      "Auditoría y ajuste técnico de tu logo actual",
      "Archivos listos para imprenta (CMYK / curvas)",
      "Asesoría en papeles, formatos y terminaciones",
    ],
    selectableItems: [
      "Carta / Menú físico",
      "Adhesivos para packaging / delivery",
      "Pendón Roller o letrero exterior",
      "Tarjetas de presentación con QR",
      "Flyers o volantes promocionales",
      "Diseño de uniforme / delantal",
      "Individuales de mesa o posavasos",
      "Etiquetas de producto",
    ],
    buttonText: "Cotizar Sistema Impreso",
    isPopular: false,
  },
  {
    id: "mixto",
    name: "Sistema Mixto 360°",
    badge: "MÁS ELEGIDO · LANZAMIENTO",
    startingPrice: 380000,
    maxSelectable: 6,
    hook: "La renovación completa: profesionaliza tu espacio físico y potencia tus ventas por internet de una sola vez.",
    baseIncludes: [
      "Identidad Visual (Logo + Paleta + Tipografías)",
      "Landing Page o Web informativa con botón WhatsApp",
      "Kit de 6 plantillas editables para redes sociales",
    ],
    selectableItems: [
      "Carta / Menú físico + versión QR",
      "Packaging / Bolsas / Stickers",
      "Pendón Roller o gráfica de vitrina",
      "3 Reels editados para Instagram/TikTok",
      "Catálogo digital en PDF interactivo",
      "Tarjetas físicas con QR directo",
      "Perfil de Google Mi Negocio optimizado",
    ],
    buttonText: "Cotizar Sistema Mixto",
    isPopular: true,
  },
  {
    id: "digital",
    name: "Sistema Digital",
    badge: "E-COMMERCE Y SERVICIOS",
    startingPrice: 250000,
    maxSelectable: 4,
    hook: "Vende más allá de la gente que pasa por tu vereda. Convierte visitas de Instagram y Google en clientes reales.",
    baseIncludes: [
      "Sitio Web o Tienda Online básica (WooCommerce/Shopify)",
      "Optimización visual de perfil de Instagram",
      "Integración directa a WhatsApp y pasarela de pago",
    ],
    selectableItems: [
      "6 Posts o Carruseles diseñados",
      "3 Reels dinámicos (edición + motion)",
      "Banners promocionales para la web",
      "Catálogo digital de productos",
      "Kit de historias destacadas y plantillas",
      "Piezas gráficas para anuncios (Meta Ads)",
    ],
    buttonText: "Cotizar Sistema Digital",
    isPopular: false,
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Pricing() {
  const numeroWhatsApp = "56963711995";

  const [selectedBySystem, setSelectedBySystem] = useState<Record<string, string[]>>({
    impreso: ["Carta / Menú físico", "Adhesivos para packaging / delivery", "Tarjetas de presentación con QR"],
    mixto: ["Carta / Menú físico + versión QR", "Packaging / Bolsas / Stickers", "3 Reels editados para Instagram/TikTok"],
    digital: ["6 Posts o Carruseles diseñados", "3 Reels dinámicos (edición + motion)"],
  });

  const formatCLP = (amount: number) => {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const toggleItem = (systemId: string, item: string, max: number) => {
    setSelectedBySystem((prev) => {
      const current = prev[systemId] || [];
      if (current.includes(item)) {
        return { ...prev, [systemId]: current.filter((i) => i !== item) };
      }
      if (current.length >= max) {
        return { ...prev, [systemId]: [...current.slice(1), item] };
      }
      return { ...prev, [systemId]: [...current, item] };
    });
  };

  const handleQuote = (system: DesignSystem) => {
    const chosen = selectedBySystem[system.id] || [];
    const itemsText =
      chosen.length > 0
        ? `\n\nPiezas que me interesan:\n- ${chosen.join("\n- ")}`
        : "";

    const message = `¡Hola Linaje Studio! Vi su web y me interesa cotizar el *${system.name}* (desde ${formatCLP(
      system.startingPrice
    )}).${itemsText}\n\n¿Me cuentan cómo empezamos?`;

    window.open(
      `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleCustomQuote = () => {
    const message = `¡Hola Linaje Studio! Necesito armar un sistema de diseño a medida para mi negocio (o consultar por planes mensuales). ¿Podemos conversar?`;
    window.open(
      `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section
      id="pricing"
      className="relative w-full bg-[#FFFFFF] text-[#111111] py-24 md:py-32 px-5 md:px-10 font-sans overflow-hidden scroll-mt-24"
    >
      {/* Ancla adicional para el QR de tus tarjetas de presentación */}
      <div id="sistemas" className="scroll-mt-24" />

      <div className="max-w-[1440px] mx-auto flex flex-col">
        {/* HEADER EDITORIAL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: easeOut }}
          className="max-w-3xl mb-14 md:mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-black/45 mb-3">
            Pago único · Sin suscripciones forzosas
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.98] text-[#111111] mb-4">
            Sistemas de diseño{" "}
            <span className="inline-block bg-[#CCFF00] text-[#111111] px-2.5 py-0.5">
              a tu medida.
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#111111]/70 font-normal max-w-xl leading-relaxed">
            Elige el sistema que necesita tu negocio, marca las piezas que quieres incluir y cotiza directo por WhatsApp.
          </p>
        </motion.div>

        {/* GRID DE SISTEMAS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full mb-10">
          {systems.map((sys, index) => {
            const selectedItems = selectedBySystem[sys.id] || [];

            return (
              <motion.div
                key={sys.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: easeOut, delay: index * 0.08 }}
                className={`relative rounded-2xl flex flex-col overflow-hidden border transition-colors ${
                  sys.isPopular
                    ? "bg-[#F5F5F2] border-[#111111] border-2 lg:-my-2"
                    : "bg-[#FFFFFF] border-black/15"
                }`}
              >
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  {/* Header Tarjeta */}
                  <div className="flex flex-col gap-2 mb-5">
                    <span
                      className={`self-start text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${
                        sys.isPopular
                          ? "bg-[#CCFF00] text-[#111111]"
                          : "bg-black/5 text-black/60"
                      }`}
                    >
                      {sys.badge}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#111111]">
                      {sys.name}
                    </h3>
                  </div>

                  {/* Precio Referencial */}
                  <div className="mb-1">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-black/45 block">
                      Inversión desde
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl md:text-4xl font-black text-[#111111] tracking-tighter">
                        {formatCLP(sys.startingPrice)}
                      </span>
                      <span className="text-xs font-semibold text-black/50">
                        / pago único
                      </span>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-[#111111]/70 leading-relaxed my-4">
                    {sys.hook}
                  </p>

                  <div className="w-full h-px bg-black/10 mb-5"></div>

                  {/* Base fija incluida */}
                  <p className="text-[11px] font-bold uppercase tracking-wider text-black/45 mb-3">
                    Base incluida:
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {sys.baseIncludes.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#CCFF00] text-[#111111] flex items-center justify-center flex-shrink-0">
                          <Check size={11} strokeWidth={3} />
                        </span>
                        <span className="text-xs md:text-sm font-medium text-[#111111] leading-snug">
                          {inc}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Selector interactivo de piezas */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                        Elige hasta {sys.maxSelectable} piezas:
                      </span>
                      <span className="text-[11px] font-bold text-black/45 tabular-nums">
                        {selectedItems.length}/{sys.maxSelectable}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {sys.selectableItems.map((item) => {
                        const isSelected = selectedItems.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() =>
                              toggleItem(sys.id, item, sys.maxSelectable)
                            }
                            className={`text-left text-[11px] px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                              isSelected
                                ? "bg-[#CCFF00] border-[#111111]/20 text-[#111111] font-semibold"
                                : "bg-transparent border-black/15 text-black/65 hover:border-black/40 hover:text-[#111111]"
                            }`}
                          >
                            <span
                              className={`w-3 h-3 rounded-sm flex items-center justify-center border ${
                                isSelected
                                  ? "bg-[#111111] border-[#111111] text-[#CCFF00]"
                                  : "border-black/25"
                              }`}
                            >
                              {isSelected && <Check size={9} strokeWidth={3.5} />}
                            </span>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Botón WhatsApp */}
                  <div className="mt-auto pt-2">
                    <button
                      onClick={() => handleQuote(sys)}
                      className={`w-full py-3.5 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 group cursor-pointer ${
                        sys.isPopular
                          ? "bg-[#111111] hover:bg-[#CCFF00] text-[#FFFFFF] hover:text-[#111111]"
                          : "bg-transparent border border-[#111111] hover:bg-[#111111] text-[#111111] hover:text-[#FFFFFF]"
                      }`}
                    >
                      <span>{sys.buttonText}</span>
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* BARRA INFERIOR DE CONTACTO / CONTINUIDAD */}
        <div className="w-full bg-[#F5F5F2] border border-black/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h4 className="text-lg md:text-xl font-black uppercase tracking-tight text-[#111111] mb-1">
              ¿Necesitas un pack a medida o diseño recurrente todos los meses?
            </h4>
            <p className="text-xs md:text-sm text-[#111111]/70">
              Armamos una propuesta exacta según las piezas de tu local o activamos un{" "}
              <span className="bg-[#CCFF00] text-[#111111] px-1.5 py-0.5 font-semibold">
                plan mensual de continuidad
              </span>
              .
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={handleCustomQuote}
              className="flex items-center justify-center gap-2 bg-[#CCFF00] hover:brightness-95 text-[#111111] font-bold py-3 px-6 rounded-full transition-all duration-300 text-sm whitespace-nowrap cursor-pointer"
            >
              <MessageSquare size={16} />
              Hablar por WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}