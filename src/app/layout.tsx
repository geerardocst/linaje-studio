import type { Metadata } from 'next';
import SmoothScroll from "./components/SmoothScroll";
import { Analytics } from '@vercel/analytics/react'; // 👈 1. AGREGA ESTA LÍNEA ARRIBA
import Navbar from "./components/Navbar"; // 👈 1. IMPORTANTE: Importamos el Navbar aquí
import "./globals.css";

// 1. METADATA DE NEXT.JS
export const metadata: Metadata = {
  metadataBase: new URL('https://linajestudio.cl'),
  title: {
    default: 'Linaje Studio | Agencia Creativa y Diseño Web',
    template: '%s | Linaje Studio',
  },
  description: 'Estudio de diseño web, branding y producción de video ads (reels) de alto impacto. Creamos experiencias digitales únicas.',
  keywords: ['Diseño Web Chile', 'Branding', 'Video Ads', 'Reels Publicitarios', 'UX UI', 'Next.js'],
  authors: [{ name: 'Linaje Studio' }],
  openGraph: {
    title: 'Linaje Studio | Agencia Creativa',
    description: 'Diseño web, branding y estrategias audiovisuales.',
    url: 'https://linajestudio.cl',
    siteName: 'Linaje Studio',
    images: [
      {
        url: 'https://linajestudio.cl/Konabil-mockup-1080x1080-4.jpg',
        width: 1200,
        height: 630,
        alt: 'Linaje Studio Portafolio',
      },
    ],
    locale: 'es_CL',
    type: 'website',
  },
};

// 2. DATOS ESTRUCTURADOS DE GOOGLE (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Producción Audiovisual y Reels para Redes Sociales",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Linaje Studio",
    "url": "https://linajestudio.cl"
  },
  "areaServed": "CL",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Servicios Digitales",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Creación de Reels y Video Ads"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diseño y Desarrollo de Sitios Web"
        }
      }
    ]
  }
};

// 3. LAYOUT PRINCIPAL
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-black text-white">
        <SmoothScroll>
          {/* 👈 2. AGREGAMOS EL NAVBAR AQUÍ (Arriba de children) */}
          <Navbar /> 
          
          {children}
        </SmoothScroll>
        <Analytics /> {/* 👈 2. AGREGA ESTA ETIQUETA AQUÍ AL FINAL */}
      </body>
    </html>
  );
}