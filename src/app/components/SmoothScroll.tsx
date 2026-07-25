"use client";

import { ReactLenis } from '@studio-freight/react-lenis';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis 
      root 
      options={{
        lerp: 0.07, // 0.07 da un efecto premium "pesado" pero sin romper la navegación
        duration: 1.2, // Tiempo máximo de viaje para anclas
        smoothWheel: true, // Activado para rueda del mouse (Desktop)
        smoothTouch: false, // ¡LA CLAVE! Desactivado para dedos (Móvil usa su scroll nativo)
      }}
    >
      {children}
    </ReactLenis>
  );

  // Dentro del useEffect o callback de inicialización de Lenis en SmoothScroll.tsx
useEffect(() => {
  if (lenis) {
    // @ts-ignore
    window.lenis = lenis;
  }
}, [lenis]);
}