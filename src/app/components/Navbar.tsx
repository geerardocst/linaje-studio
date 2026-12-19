"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { motion, AnimatePresence } from "framer-motion";

const easeMenu = [0.76, 0, 0.24, 1] as const;

const navLinks = [
  { label: "Trabajos", href: "/#trabajos", id: "#trabajos" },
  { label: "Servicios", href: "/#servicios", id: "#servicios" },
  { label: "Planes", href: "/#pricing", id: "#pricing" },
  { label: "El Estudio", href: "/#estudio", id: "#estudio" },
];

export default function Navbar() {
  const lenis = useLenis();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const numeroWhatsApp = "+56939566653";
  const mensajeWa =
    "Hola! Vengo de su sitio web y me gustaría recibir una asesoría gratuita.";
  const urlWhatsapp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
    mensajeWa
  )}`;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [isOpen, lenis]);

const handleScroll = (
  e: React.MouseEvent<HTMLAnchorElement>,
  targetId: string
) => {
  setIsOpen(false);
  if (pathname === "/") {
    e.preventDefault();
    if (targetId === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
};

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[110] bg-[#F5F5F2]/90 backdrop-blur-md">
        <div className="w-full px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
          {/* Logo más grande y en negro */}
          <Link
            href="/"
            onClick={(e) => handleScroll(e, "#hero")}
            className="flex items-center shrink-0"
          >
            <img
  src="/LOGO-NEGRO.png"
  alt="Linaje Studio"
  className="h-8 md:h-9 w-auto object-contain cursor-pointer"
/>
          </Link>

          {/* Links desktop alineados a la derecha con giro en hover */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={(e) => handleScroll(e, link.id)}
                className="group relative overflow-hidden h-[1.3em] inline-flex flex-col text-[#111111] text-xs md:text-[13px] uppercase tracking-wider font-semibold"
              >
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full group-hover:rotate-3">
                  {link.label}
                </span>
                <span className="block absolute top-full left-0 transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full group-hover:rotate-0 rotate-3">
                  {link.label}
                </span>
              </Link>
            ))}

            <a
              href={urlWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#CCFF00] text-[#111111] px-5 py-2.5 rounded-full font-bold text-xs md:text-sm hover:brightness-95 active:scale-[0.98] transition-all"
            >
              Asesoría gratis
            </a>
          </div>

          {/* Botón móvil (MENU) */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-[#111111] text-xs uppercase tracking-widest font-semibold py-2 focus:outline-none"
            aria-label="Abrir menú"
          >
            MENU
          </button>
        </div>
      </nav>

      {/* Menú móvil Fullscreen negro estilo Möbius */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.65, ease: easeMenu }}
            className="fixed inset-0 z-[120] md:hidden bg-[#000000] text-white flex flex-col justify-between"
          >
            {/* Header superior del menú (Logo blanco + CLOSE) */}
            <div className="w-full px-5 h-16 flex items-center justify-between shrink-0">
              <Link
                href="/"
                onClick={(e) => handleScroll(e, "#hero")}
                className="flex items-center"
              >
                <img
  src="/LOGO-BLANCO.png"
  alt="Linaje Studio"
  className="h-8 w-auto object-contain"
/>
              </Link>

              <button
                onClick={() => setIsOpen(false)}
                className="text-white text-xs uppercase tracking-widest font-semibold py-2 focus:outline-none"
                aria-label="Cerrar menú"
              >
                CLOSE
              </button>
            </div>

            {/* Links centrados grandes */}
            <div className="flex-1 flex flex-col items-center justify-center gap-7 px-6 -mt-8">
              {navLinks.map((link, i) => (
                <div key={link.id} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "100%", opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      ease: easeMenu,
                      delay: 0.15 + i * 0.06,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => handleScroll(e, link.id)}
                      className="block text-white text-4xl font-semibold tracking-tight hover:opacity-60 transition-opacity"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Botón de acción abajo */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: easeMenu, delay: 0.38 }}
              className="px-6 pb-10 flex justify-center shrink-0"
            >
              <a
                href={urlWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="bg-[#CCFF00] text-[#111111] px-7 py-3 rounded-full font-bold text-sm tracking-wide hover:brightness-95 active:scale-[0.98] transition-all"
              >
                Asesoría gratis
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}