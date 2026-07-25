"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  X,
  Zap,
  ArrowRight,
  Star,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  FileText,
  UploadCloud,
  Rocket,
} from "lucide-react";

const products = [
  {
    id: "landing",
    name: "🚀 Landing Express",
    categoryLabel: "Landing Page",
    badge: "Más Vendido",
    rating: "5.0 ★★★★★",
    deliveryTime: "Entrega 24h",
    hook: "Convierte más visitas en clientes reales y acelera tus ventas.",
    basePrice: 250000,
    idealFor: [
      "Campañas Meta & TikTok Ads",
      "Google Search Ads",
      "Captación directa de Leads",
    ],
    includes: [
      "Diseño UX/UI de Alto Impacto",
      "100% Adaptado a Celulares",
      "Botón a WhatsApp + Formulario",
      "Dominio y Hosting incluidos",
      "Google Analytics 4 & Carga Rápida",
    ],
    excludes: [
      "Sistema de Carrito (Ecommerce)",
      "Sección de Blog o Área Privada",
    ],
    whatsappMsg: "Hola Linaje Studio! Quiero comprar la Landing Express.",
    addons: [
      { id: "copy", name: "Copywriting Persuasivo", price: 80000 },
      { id: "seo", name: "SEO Avanzado", price: 90000 },
    ],
  },
  {
    id: "web",
    categoryLabel: "Sitio Web",
    name: "💻 Sitio Web Corporativo",
    badge: "Recomendado B2B",
    rating: "5.0 ★★★★★",
    deliveryTime: "Entrega 48h",
    hook: "Posiciona tu empresa con autoridad y cierra contratos de alto valor.",
    basePrice: 490000,
    idealFor: [
      "Empresas y Consultoras B2B",
      "Startups en escalamiento",
      "Proveedores de Servicios",
    ],
    includes: [
      "Hasta 5 Secciones Dinámicas",
      "CMS Autoadministrable",
      "Diseño Corporativo Premium",
      "Optimización SEO Estructural",
      "Formularios B2B + WhatsApp",
    ],
    excludes: ["Desarrollo de Software a Medida", "Redacción desde cero"],
    whatsappMsg: "Hola Linaje Studio! Quiero comprar el Sitio Web Corporativo.",
    addons: [
      { id: "blog", name: "Módulo Blog CMS", price: 100000 },
      { id: "copy", name: "Redacción de Contenidos", price: 120000 },
    ],
  },
  {
    id: "dashboard",
    categoryLabel: "Dashboard & BI",
    name: "📊 Dashboard B2B & Data",
    badge: "Solución SaaS",
    rating: "5.0 ★★★★★",
    deliveryTime: "Entrega 48h",
    hook: "Visualiza tus métricas clave y toma decisiones con datos claros.",
    basePrice: 380000,
    idealFor: [
      "SaaS y Plataformas Digitales",
      "Equipos de Operaciones y Ventas",
      "Paneles de Control de Métricas",
    ],
    includes: [
      "UI para Métricas & KPIs",
      "Modo Oscuro / Modo Claro",
      "Gráficos y Tablas Custom",
      "Design System listo para Devs",
    ],
    excludes: ["Programación de Backend o Base de Datos"],
    whatsappMsg: "Hola Linaje Studio! Quiero comprar el Diseño de Dashboard B2B.",
    addons: [
      { id: "dark", name: "Versión Dark Mode Completa", price: 70000 },
      { id: "proto", name: "Prototipo Interactivo Figma", price: 110000 },
    ],
  },
  {
    id: "branding",
    categoryLabel: "Branding",
    name: "🎨 Branding Essentials",
    badge: "Marca Premium",
    rating: "5.0 ★★★★★",
    deliveryTime: "Entrega 3 Días",
    hook: "Haz que tu marca se vea 10 veces más profesional e inolvidable.",
    basePrice: 350000,
    idealFor: [
      "Lanzamiento de nuevas marcas",
      "Rebranding de negocios existentes",
      "Marcas que buscan diferenciación",
    ],
    includes: [
      "Isotipo + Logotipo Principal",
      "Paleta de Colores & Tipografías",
      "Manual de Marca Digital",
      "Plantillas para Redes Sociales",
    ],
    excludes: ["Registro Legal en INAPI"],
    whatsappMsg: "Hola Linaje Studio! Quiero Branding Essentials.",
    addons: [
      { id: "social", name: "Pack 12 Plantillas Social Media", price: 90000 },
      { id: "motion", name: "Logo Animado en Video", price: 80000 },
    ],
  },
];

const steps = [
  {
    step: "01",
    title: "Compra",
    desc: "Selecciona tu producto y confirma por WhatsApp en 1 clic.",
    icon: ShoppingBag,
  },
  {
    step: "02",
    title: "Formulario",
    desc: "Completa un breve formulario con los detalles de tu marca.",
    icon: FileText,
  },
  {
    step: "03",
    title: "Sube Contenido",
    desc: "Adjunta tu logo, textos o imágenes en nuestra carpeta compartida.",
    icon: UploadCloud,
  },
  {
    step: "04",
    title: "Recibe tu Proyecto",
    desc: "Revisa, aprueba y lanza tu proyecto digital 100% activo.",
    icon: Rocket,
  },
];

export default function Pricing() {
  const [activeTab, setActiveTab] = useState("landing");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const numeroWhatsApp = "+56963711995";

  const currentProduct = products.find((p) => p.id === activeTab) || products[0];

  const calculateTotal = () => {
    const addonsTotal = currentProduct.addons
      .filter((addon) => selectedAddons.includes(addon.id))
      .reduce((sum, addon) => sum + addon.price, 0);
    return currentProduct.basePrice + addonsTotal;
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleTabChange = (productId: string) => {
    setActiveTab(productId);
    setSelectedAddons([]);
  };

  const formatCLP = (amount: number) => {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getWhatsAppURL = () => {
    const activeAddonsList = currentProduct.addons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => `+ ${a.name}`)
      .join("\n");

    const message = `${currentProduct.whatsappMsg}\n\n*Precio Total:* ${formatCLP(
      calculateTotal()
    )} CLP + IVA${
      activeAddonsList ? `\n*Extras Incluidos:*\n${activeAddonsList}` : ""
    }\n\n¿Cuáles son los pasos a seguir?`;

    return `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
      message
    )}`;
  };

  const handleBuy = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/mercadopago", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: currentProduct.name,
          price: calculateTotal(),
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (data.init_point) {
        window.location.href = data.init_point;
      } else {
        alert("Error al procesar el pago. Inténtalo de nuevo.");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un problema al procesar tu pago.");
      setIsLoading(false);
    }
  };

  return (
    <section
      id="pricing"
      className="w-full bg-[#F4F3FF] text-slate-900 py-16 px-4 md:px-8 border-t border-slate-200/60"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* HEADER */}
        <div className="text-center max-w-2xl mb-8">
          <span className="text-[#6D28D9] uppercase text-[10px] tracking-widest font-extrabold px-3 py-1 rounded-full border border-[#7C3AED]/20 bg-[#7C3AED]/10 inline-flex items-center gap-1.5 mb-3">
            <Sparkles size={12} /> Tienda Digital
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.95] text-slate-950">
            Cubrimos todas tus necesidades{" "}
            <span className="text-[#6D28D9]"> de diseño.</span>
          </h2>
        </div>

        {/* PILLS */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-md">
          {products.map((p) => {
            const isActive = activeTab === p.id;
            return (
              <button
                key={p.id}
                onClick={() => handleTabChange(p.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 border ${
                  isActive
                    ? "bg-[#6D28D9] text-white border-[#6D28D9] shadow-[0_4px_15px_rgba(109,40,217,0.3)] scale-105"
                    : "bg-white text-slate-700 border-slate-200/80 hover:border-[#7C3AED]/40 hover:text-[#6D28D9]"
                }`}
              >
                {p.categoryLabel}
              </button>
            );
          })}
        </div>

        {/* TARJETA DE PRODUCTO CON ANIMACIÓN */}
        <div className="w-full max-w-4xl mb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_15px_40px_rgba(109,40,217,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* COLUMNA IZQUIERDA */}
              <div className="lg:col-span-7 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#7C3AED]/10 text-[#6D28D9]">
                      {currentProduct.badge}
                    </span>
                    <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Star size={10} className="fill-amber-500" />{" "}
                      {currentProduct.rating}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full flex items-center gap-1 ml-auto">
                      <Zap size={10} className="text-[#6D28D9]" />{" "}
                      {currentProduct.deliveryTime}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black uppercase tracking-tight text-slate-950 mb-2">
                    {currentProduct.name}
                  </h3>

                  <p className="text-sm font-bold text-[#6D28D9] mb-5 leading-snug">
                    "{currentProduct.hook}"
                  </p>

                  <div className="mb-5">
                    <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2">
                      Ideal Para:
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {currentProduct.idealFor.map((item, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-semibold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100"
                        >
                          • {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                    <div>
                      <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1">
                        <Check size={12} className="text-emerald-600" />{" "}
                        Incluye:
                      </h5>
                      <ul className="space-y-1.5">
                        {currentProduct.includes.map((inc, i) => (
                          <li
                            key={i}
                            className="text-[11px] font-medium text-slate-700 flex items-start gap-1.5"
                          >
                            <span className="text-emerald-600 font-bold">✓</span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1">
                        <X size={12} className="text-rose-500" /> No Incluye:
                      </h5>
                      <ul className="space-y-1.5">
                        {currentProduct.excludes.map((exc, i) => (
                          <li
                            key={i}
                            className="text-[11px] font-medium text-slate-400 flex items-start gap-1.5"
                          >
                            <span className="text-rose-400 font-bold">✕</span>
                            <span>{exc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* COLUMNA DERECHA */}
              <div className="lg:col-span-5 p-6 md:p-8 bg-slate-50/60 flex flex-col justify-between">
                <div>
                  <div className="mb-6 pb-4 border-b border-slate-200/80">
                    <span className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold block mb-0.5">
                      Precio de Inversión
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xs font-bold text-slate-500">
                        Desde
                      </span>
                      <span className="text-3xl md:text-4xl font-black tracking-tighter text-[#6D28D9]">
                        {formatCLP(calculateTotal())}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-semibold block mt-0.5">
                      CLP + IVA • Pago Único
                    </span>
                  </div>

                  <div className="mb-6">
                    <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-900 mb-2 flex items-center gap-1">
                      <Sparkles size={12} className="text-[#6D28D9]" /> Extras
                      opcionales:
                    </h5>
                    <div className="space-y-2">
                      {currentProduct.addons.map((addon) => {
                        const isChecked = selectedAddons.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            onClick={() => toggleAddon(addon.id)}
                            className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all duration-200 select-none ${
                              isChecked
                                ? "bg-white border-[#7C3AED] shadow-sm text-slate-950"
                                : "bg-white/60 border-slate-200/80 text-slate-600 hover:border-slate-300"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                  isChecked
                                    ? "bg-[#6D28D9] border-[#6D28D9] text-white"
                                    : "border-slate-300 bg-white"
                                }`}
                              >
                                {isChecked && <Check size={10} strokeWidth={3} />}
                              </div>
                              <span className="text-[11px] font-bold">
                                {addon.name}
                              </span>
                            </div>
                            <span className="text-[11px] font-extrabold text-[#6D28D9]">
                              +{formatCLP(addon.price)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* BOTÓN */}
                <div>
                  <button
                    onClick={handleBuy}
                    disabled={isLoading}
                    className="w-full py-3.5 px-5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-extrabold uppercase tracking-wider text-xs md:text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_6px_20px_rgba(109,40,217,0.25)] hover:scale-[1.01] active:scale-[0.99] group cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin h-5 w-5 mr-2 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Procesando...
                      </>
                    ) : (
                      <>
                        <span>Comprar Ahora</span>
                        <ArrowRight
                          size={16}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </>
                    )}
                  </button>

                  <div className="mt-3 flex items-center justify-center gap-1.5 text-slate-500 text-[11px] font-semibold">
                    <ShieldCheck size={14} className="text-emerald-600" />
                    <span>Respuesta en &lt; 15 min por WhatsApp</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SECCIÓN: ¿CÓMO FUNCIONA? (fuera del motion) */}
        <div className="w-full max-w-4xl pt-8 border-t border-slate-200/60">
          <div className="text-center mb-10">
            <span className="text-[#6D28D9] uppercase text-[10px] tracking-widest font-extrabold px-3 py-1 rounded-full border border-[#7C3AED]/20 bg-[#7C3AED]/10 inline-block mb-2">
              Paso a Paso
            </span>
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-slate-950">
              ¿Cómo funciona?
            </h3>
            <p className="text-xs md:text-sm text-slate-500 font-medium mt-1">
              Sin procesos complicados. Tu proyecto listo en 4 simples pasos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {steps.map((s, index) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col items-center text-center relative group hover:border-[#7C3AED]/40 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 text-[#6D28D9] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Icon size={20} />
                  </div>

                  <span className="text-[10px] font-black uppercase text-[#6D28D9] tracking-widest mb-1">
                    Paso {s.step}
                  </span>

                  <h4 className="text-base font-black uppercase tracking-tight text-slate-950 mb-1">
                    {s.title}
                  </h4>

                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    {s.desc}
                  </p>

                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                      ↓
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}