"use client";

import React, { useEffect, useRef } from "react";

export default function QuienesSomos() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId: number;

    // Configuración de partículas (o mejor: gradientes animados)
    // Vamos a usar gradientes radiales que se mueven lentamente
    const gradients: { x: number; y: number; radius: number; dx: number; dy: number }[] = [];

    // Crear 6 gradientes de diferentes tamaños y velocidades
    const colors = ["#CCFF00", "#B8E600", "#A3CC00", "#88B300", "#6B9900", "#4D8000"];
    for (let i = 0; i < 8; i++) {
      gradients.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 100 + Math.random() * 300,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Fondo negro base
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, width, height);

      // Dibujar cada gradiente
      gradients.forEach((g) => {
        // Mover
        g.x += g.dx;
        g.y += g.dy;

        // Rebote en bordes
        if (g.x < -g.radius || g.x > width + g.radius) g.dx *= -1;
        if (g.y < -g.radius || g.y > height + g.radius) g.dy *= -1;

        // Crear gradiente radial
        const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.radius);
        const alpha = 0.05 + Math.random() * 0.01; // variación sutil
        grad.addColorStop(0, `rgba(204, 255, 0, ${0.15 + Math.random() * 0.05})`);
        grad.addColorStop(0.5, `rgba(204, 255, 0, ${0.05 + Math.random() * 0.02})`);
        grad.addColorStop(1, "rgba(204, 255, 0, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // Añadir un par de círculos brillantes que se mueven más rápido
      const time = Date.now() * 0.0005;
      for (let i = 0; i < 3; i++) {
        const cx = width / 2 + Math.sin(time + i * 2) * width * 0.3;
        const cy = height / 2 + Math.cos(time * 0.7 + i * 1.5) * height * 0.3;
        const radius = 150 + Math.sin(time + i) * 50;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(204, 255, 0, 0.08)`);
        grad.addColorStop(0.5, `rgba(204, 255, 0, 0.03)`);
        grad.addColorStop(1, "rgba(204, 255, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Canvas de fondo */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Contenido */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center text-white">
        {/* Etiqueta */}
        <div className="flex justify-center mb-6">
          <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#CCFF00] border border-[#CCFF00]/20 px-3 py-1 rounded-full">
            Linaje Studio de Diseño
          </span>
        </div>

        {/* Título */}
        <h1 className="font-zalando font-black text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.95]">
         LO QUE<br />
          <span className="text-[#CCFF00]">HACEMOS.</span>
        </h1>

        {/* Descripción */}
        <p className="text-base md:text-lg text-white/60 font-light leading-relaxed max-w-xl mx-auto mt-6">
Diseñamos marcas, tiendas online y experiencias digitales enfocadas en mejorar la presencia de tu negocio, aumentar la confianza de tus clientes y potenciar la conversión.        </p>

        {/* Palabras clave */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-10">
          <div className="flex items-center gap-2">
            <span className="text-2xl md:text-3xl font-black text-[#CCFF00]">+</span>
            <span className="text-sm font-bold text-white/80">Sistemas que funcionan</span>
          </div>
          <div className="w-px h-6 bg-white/10"></div>
          <div className="flex items-center gap-2">
            <span className="text-2xl md:text-3xl font-black text-[#CCFF00]">✦</span>
            <span className="text-sm font-bold text-white/80">Claridad accionable</span>
          </div>
          <div className="w-px h-6 bg-white/10"></div>
          <div className="flex items-center gap-2">
            <span className="text-2xl md:text-3xl font-black text-[#CCFF00]">∞</span>
            <span className="text-sm font-bold text-white/80">Legado tangible</span>
          </div>
        </div>

        {/* Línea y cierre */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <div className="w-12 h-[2px] bg-[#CCFF00]"></div>
          <span className="text-xs font-bold text-white/30 uppercase tracking-widest">
            Santiago · Chile · 2026
          </span>
          <div className="w-12 h-[2px] bg-[#CCFF00]"></div>
        </div>
      </div>
    </section>
  );
}