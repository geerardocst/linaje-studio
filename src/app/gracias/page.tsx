"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle, FileText, Upload, Rocket, ArrowLeft } from "lucide-react";
import { Widget } from "@uploadcare/react-widget";

export default function GraciasPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    empresa: "",
    descripcion: "",
    archivoUrl: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.UPLOADCARE_LOCALE = 'es';
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = (fileInfo: any) => {
    if (fileInfo && fileInfo.cdnUrl) {
      setFormData({ ...formData, archivoUrl: fileInfo.cdnUrl });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/enviar-formulario", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Error al enviar el formulario");
      }

      setIsSent(true);
      setFormData({ nombre: "", email: "", telefono: "", empresa: "", descripcion: "", archivoUrl: "" });
    } catch (err) {
      setError("Hubo un problema al enviar tu mensaje. Inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#6D28D9] to-black text-white flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <CheckCircle size={48} className="text-emerald-400" />
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-black text-center text-white mb-2">
          ¡Gracias por tu compra! 🎉
        </h1>
        <p className="text-center text-white/70 text-sm mb-8">
          Completa el formulario para comenzar tu proyecto.
        </p>

        {isSent ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold">¡Formulario enviado!</h2>
            <p className="text-white/70 mt-2">
              Te contactaremos en las próximas 24 horas para coordinar los detalles.
            </p>
            <Link
              href="/"
              className="inline-block mt-6 text-white/70 hover:text-white text-sm"
            >
              Volver al inicio
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-white/80 mb-1">
                Nombre completo *
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                placeholder="Ej. Juan Pérez"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-white/80 mb-1">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                placeholder="juan@ejemplo.com"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-white/80 mb-1">
                Teléfono *
              </label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                placeholder="+569 1234 5678"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-white/80 mb-1">
                Empresa / Proyecto
              </label>
              <input
                type="text"
                name="empresa"
                value={formData.empresa}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                placeholder="Tu marca o proyecto"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-white/80 mb-1">
                Breve descripción del proyecto *
              </label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                required
                rows={4}
                className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                placeholder="¿Qué necesitas? Cuéntanos..."
              />
            </div>

            {/* CAMPO DE SUBIDA DE ARCHIVOS */}
            <div>
              <label className="block text-sm font-bold text-white/80 mb-1">
                Sube tu logo o imágenes (opcional)
              </label>
              <Widget
                publicKey={process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY!}
                id="file-upload"
                onChange={handleFileUpload}
                multiple={true}
                clearable={true}
                previewStep={true}
                imgOnly={false}
                tabs="file url"
                className="w-full"
                locale="es" 
              />
              {formData.archivoUrl && (
                <p className="text-xs text-emerald-400 mt-1">
                  ✅ Archivo subido correctamente
                </p>
              )}
            </div>

            {error && (
              <div className="text-red-400 text-sm text-center">{error}</div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-extrabold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_6px_20px_rgba(109,40,217,0.25)] hover:scale-[1.01] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Enviando...
                </>
              ) : (
                "Enviar formulario"
              )}
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-white/10">
          <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-3">
            📋 ¿Qué sigue?
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-1">
                <CheckCircle size={18} className="text-emerald-400" />
              </div>
              <p className="text-[10px] text-white/60 font-bold">Compra</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-[#6D28D9]/30 flex items-center justify-center mx-auto mb-1">
                <FileText size={18} className="text-[#8B5CF6]" />
              </div>
              <p className="text-[10px] text-white/80 font-bold">Formulario</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-1">
                <Upload size={18} className="text-white/60" />
              </div>
              <p className="text-[10px] text-white/60 font-bold">Sube contenido</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-1">
                <Rocket size={18} className="text-white/60" />
              </div>
              <p className="text-[10px] text-white/60 font-bold">Recibe proyecto</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-white/50 hover:text-white text-sm flex items-center justify-center gap-1 transition">
            <ArrowLeft size={14} /> Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}