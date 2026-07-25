"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLenis } from '@studio-freight/react-lenis';
import { Menu, X } from 'lucide-react'; // Iconos para el menú móvil

export default function Navbar() {
  const lenis = useLenis();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const numeroWhatsApp = "+56963711995";
  const mensajeWa = "Hola! Vengo de su sitio web y me gustaría recibir una asesoría gratuita.";
  const urlWhatsapp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWa)}`;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setIsOpen(false); // Cierra el menú móvil si está abierto

    if (pathname === '/') {
      e.preventDefault();
      
      if (targetId === '#hero') {
        lenis?.scrollTo(0, {
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        lenis?.scrollTo(targetId, {
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    }
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] md:w-auto">
      <div className="bg-[#2A2A2A] rounded-full px-6 py-3 flex items-center justify-between gap-6 md:gap-12 shadow-2xl border border-white/10 relative">
        
        {/* LOGO (Lleva al Hero o al Inicio) */}
        <Link href="/" onClick={(e) => handleScroll(e, '#hero')}>
          <img 
            src="/LOGO-OFICIAL.png" 
            alt="Linaje" 
            className="h-7 md:h-8 object-contain cursor-pointer" /* 👈 Logo más grande en mobile */
          />
        </Link>

        {/* ENLACES DEL MENÚ (DESKTOP) */}
        <div className="hidden md:flex items-center gap-8 text-white/90 text-sm font-medium">
          <Link 
            href="/#portafolio" 
            onClick={(e) => handleScroll(e, '#portafolio')}
            className="hover:text-[#CCFF00] transition-colors"
          >
            Portafolio
          </Link>
          <Link 
            href="/#servicios" 
            onClick={(e) => handleScroll(e, '#servicios')}
            className="hover:text-[#CCFF00] transition-colors"
          >
            Servicios
          </Link>
          <Link 
            href="/#estudio" 
            onClick={(e) => handleScroll(e, '#estudio')}
            className="hover:text-[#CCFF00] transition-colors"
          >
            El Estudio
          </Link>
        </div>

        {/* CONTENEDOR BOTONES DERECHA MÓVIL/DESKTOP */}
        <div className="flex items-center gap-3">
          {/* BOTÓN CTA */}
          <a 
            href={urlWhatsapp} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-[#CCFF00] text-black px-4 md:px-6 py-2 md:py-2.5 rounded-full font-bold text-xs md:text-sm hover:bg-white transition-colors whitespace-nowrap"
          >
            Asesoría gratis
          </a>

          {/* BOTÓN HAMBURGUESA (SOLO MÓVIL) */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-1 focus:outline-none"
            aria-label="Abrir menú"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MENÚ DESPLEGABLE FLOTANTE (MÓVIL) */}
        {isOpen && (
          <div className="absolute top-16 left-0 w-full bg-[#2A2A2A] border border-white/10 rounded-2xl p-6 flex flex-col gap-5 text-center shadow-2xl md:hidden z-50">
            <Link 
              href="/#portafolio" 
              onClick={(e) => handleScroll(e, '#portafolio')}
              className="text-white text-base font-semibold hover:text-[#CCFF00]"
            >
              Portafolio
            </Link>
            <Link 
              href="/#servicios" 
              onClick={(e) => handleScroll(e, '#servicios')}
              className="text-white text-base font-semibold hover:text-[#CCFF00]"
            >
              Servicios
            </Link>
            <Link 
              href="/#estudio" 
              onClick={(e) => handleScroll(e, '#estudio')}
              className="text-white text-base font-semibold hover:text-[#CCFF00]"
            >
              El Estudio
            </Link>
          </div>
        )}

      </div>
    </nav>
  );
}