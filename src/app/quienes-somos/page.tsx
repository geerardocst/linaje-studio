"use client";

import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CheckCircle, Sparkles, Zap, Shield, ArrowRight } from "lucide-react";

export default function QuienesSomos() {
  return (
    <main className="bg-white text-black min-h-screen">
      <Navbar />

      {/* Hero interno */}
      <section className="relative w-full bg-black text-white py-20 md:py-32 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-[0.05] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-[10px] uppercase tracking-widest font-extrabold text-white/40 border border-white/10 px-3 py-1 rounded-full inline-block mb-6">
            Sobre nosotros
          </span>
          <h1 className="font-zalando font-black text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[1.05] text-white">
            No somos una <br />
            <span className="text-[#CCFF00]">agencia más.</span>
          </h1>
          <p className="text-base md:text-lg text-white/70 font-light leading-relaxed max-w-2xl mx-auto mt-6">
            Somos una firma que construye legado. Diseñamos identidades y experiencias digitales con propósito,
            para marcas que entienden que su imagen es su activo más estratégico.
          </p>
        </div>
      </section>

      {/* Contenido principal */}
      <section className="w-full bg-white py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Misión */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center mb-20">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#6D28D9] border border-[#6D28D9]/20 px-3 py-1 rounded-full inline-block mb-4">
                Nuestra misión
              </span>
              <h3 className="font-zalando font-black text-3xl md:text-4xl uppercase tracking-tight text-black mb-4">
                Convertir complejidad <br />
                en <span className="text-[#6D28D9]">claridad accionable.</span>
              </h3>
              <p className="text-base text-black/60 leading-relaxed">
                Ayudamos a marcas y empresas a comunicar mejor, guiar decisiones y optimizar cada punto de contacto digital.
                Desde la estrategia hasta la ejecución, cada pieza tiene un propósito: que tu cliente entienda, confíe y elija.
              </p>
            </div>
            <div className="bg-[#F4F3FF] rounded-3xl p-8 md:p-12 flex items-center justify-center border border-[#7C3AED]/10">
              <div className="text-center">
                <p className="text-5xl md:text-7xl font-zalando font-black text-[#6D28D9]">++</p>
                <p className="text-sm font-bold text-black/60 mt-2">Sistemas que funcionan</p>
              </div>
            </div>
          </div>

          {/* Valores */}
          <div className="border-t border-black/5 pt-16">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#6D28D9] border border-[#6D28D9]/20 px-3 py-1 rounded-full inline-block mb-8">
              Nuestros pilares
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#F4F3FF] rounded-2xl p-6 border border-[#7C3AED]/10 hover:shadow-lg transition duration-300">
                <div className="w-12 h-12 rounded-full bg-[#6D28D9]/10 flex items-center justify-center mb-4">
                  <CheckCircle size={24} className="text-[#6D28D9]" />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">Origen con propósito</h4>
                <p className="text-sm text-black/60 leading-relaxed">
                  Cada decisión nace desde una base sólida, estratégica y consciente. Nada es arbitrario.
                </p>
              </div>

              <div className="bg-[#F4F3FF] rounded-2xl p-6 border border-[#7C3AED]/10 hover:shadow-lg transition duration-300">
                <div className="w-12 h-12 rounded-full bg-[#6D28D9]/10 flex items-center justify-center mb-4">
                  <Zap size={24} className="text-[#6D28D9]" />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">Evolución constante</h4>
                <p className="text-sm text-black/60 leading-relaxed">
                  El diseño, la tecnología y la comunicación se refinan con el tiempo, sin perder identidad.
                </p>
              </div>

              <div className="bg-[#F4F3FF] rounded-2xl p-6 border border-[#7C3AED]/10 hover:shadow-lg transition duration-300">
                <div className="w-12 h-12 rounded-full bg-[#6D28D9]/10 flex items-center justify-center mb-4">
                  <Shield size={24} className="text-[#6D28D9]" />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">Legado tangible</h4>
                <p className="text-sm text-black/60 leading-relaxed">
                  No buscamos solo impacto inmediato, sino construir activos que perduren y generen valor real.
                </p>
              </div>
            </div>
          </div>

          {/* CTA final */}
          <div className="border-t border-black/5 pt-16 mt-16 text-center">
            <p className="text-sm text-black/40 font-bold uppercase tracking-widest mb-4">
              ¿Listo para construir legado?
            </p>
            <Link
              href="/#pricing"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-extrabold uppercase tracking-widest text-xs hover:bg-[#6D28D9] hover:scale-105 transition-all duration-300"
            >
              Ver planes
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}