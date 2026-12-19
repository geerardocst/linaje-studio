import type { Metadata } from 'next';
import { Inter, Instrument_Serif } from 'next/font/google';
import SmoothScroll from "./components/SmoothScroll";
import { Analytics } from '@vercel/analytics/react';
import Navbar from "./components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument'
});

export const metadata: Metadata = {
  title: "Linaje Studio — Diseño por suscripción",
  description: "Diseño web, branding y contenido audiovisual de alto impacto. Nada comunica por accidente.",
  icons: {
    icon: "/isotipo-verdelima.png",
    shortcut: "/isotipo-verdelima.png",
    apple: "/isotipo-verdelima.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${instrument.variable}`}>
      <head>
        {/* ... script jsonLd ... */}
      </head>
      <body className={`${inter.variable} ${instrument.variable} font-zalando bg-[#F5F5F2] text-[#111111] antialiased`}>
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}