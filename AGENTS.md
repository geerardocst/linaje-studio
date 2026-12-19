cat > ~/linaje-studio/AGENTS.md << 'EOF'
# Linaje Studio — Reglas de diseño, código y seguridad

## Stack
- Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS 4.
- Animación: Framer Motion + GSAP + Lenis (smooth scroll).
- Iconos: Lucide.
- Fuentes: Instrument Serif (display, variable --font-instrument), Zalando Sans Expanded (body, .font-zalando).
- Integraciones activas: Uploadcare, Resend/SendGrid, Vercel Analytics.
- MercadoPago: eliminado (no reintroducir).

## 1. Dirección visual (Taste)
- Editorial, minimalista, mucho aire, tipografía fuerte.
- Fondo: #F5F5F2. Texto: #111111.
- Acento único: #CCFF00 (verde lima).
- Referencia: https://mobius.framer.website/
- Ritmo: frases cortas, secciones que respiran, numeración A/ B/ C/ D/ donde aplique.

## 2. Auditoría anti-IA (Impecable)
- Prohibido como acento o degradado: indigo, violet, purple, fuchsia, pink.
- Prohibido como única fuente: Inter, Roboto, Open Sans.
- Prohibido: hero centrado con badge y dos botones; tres tarjetas iguales con icono en cuadro de color; rounded-3xl + shadow-2xl en superficies planas.
- Prohibido: blur tipo aurora, glow de cursor, preloaders con spinner.
- Prohibido copy de relleno: "Supercharge", "Unleash", "Next-generation".
- Iconos: solo Lucide, solo si aportan info que el texto no dice.
- Contraste mínimo 4.5:1 en texto crítico.

## 3. Movimiento (Emil Kowalski)
- Duraciones UI < 300ms. Curvas Bézier personalizadas.
- Solo transform y opacity (nunca width/height/margin).
- :active con scale(0.97) en botones.
- No animar interacciones de alta frecuencia.

## 4. Scroll (Scroll Craft)
- Un solo momento diseñado de scroll, no encadenar dispositivos.
- No addEventListener('scroll') para animar (usar Lenis/ScrollTrigger).
- Verificar en desktop, mobile y reduced-motion.

## 5. Verificación
- Levantar npm run dev y revisar en 390/768/1440/1920.
- Listar defectos reales (desbordes, solapes, recortes, contraste).
- Corregir y volver a revisar.

## 6. Seguridad
- No exponer process.env.* en componentes cliente.
- Validar inputs de API con Zod (ya en dependencias).
- Mantener CSP en next.config.ts (sin URLs de MercadoPago).
- No commitear .env.local.
- Rate limit o verificación básica en api/enviar-formulario.
- No reintroducir MercadoPago.