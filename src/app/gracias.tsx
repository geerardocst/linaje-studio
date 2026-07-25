"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle, Calendar, FileText, Upload, Rocket, ArrowLeft } from "lucide-react";

export default function GraciasPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    empresa: "",
    fechaReunion: "",
    horaReunion: "10:00",
    descripcion: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí enviarías los datos a tu correo, Google Sheets, etc.
    // Por ahora, solo mostramos un mensaje de confirmación
    alert("¡Formulario enviado! Te contactaremos en las próximas 24 horas.");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#6D28D9] to-black text-white flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
        
        {/* Icono de éxito */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <CheckCircle size={48} className="text-emerald-400" />
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-black text-center text-white mb-2">
          ¡Gracias por tu compra! 🎉
        </h1>
        <p className="text-center text-white/70 text-sm mb-8">
          Hemos recibido tu pago. Completa el formulario para comenzar tu proyecto.
        </p>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-bold text-white/80 mb-1">Nombre completo *</label>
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

          {/* Email */}
          <div>
            <label className="block text-sm font-bold text-white/80 mb-1">Email *</label>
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

          {/* Teléfono */}
          <div>
            <label className="block text-sm font-bold text-white/80 mb-1">Teléfono *</label>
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

          {/* Empresa */}
          <div>
            <label className="block text-sm font-bold text-white/80 mb-1">Empresa / Proyecto</label>
            <input
              type="text"
              name="empresa"
              value={formData.empresa}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
              placeholder="Tu marca o proyecto"
            />
          </div>

          {/* Fecha de reunión */}
          <div>
            <label className="block text-sm font-bold text-white/80 mb-1">
              ¿Qué día prefieres para nuestra reunión de inicio?
            </label>
            <input
              type="date"
              name="fechaReunion"
              value={formData.fechaReunion}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
            />
          </div>

          {/* Hora de reunión */}
          <div>
            <label className="block text-sm font-bold text-white/80 mb-1">¿A qué hora?</label>
            <select
              name="horaReunion"
              value={formData.horaReunion}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
            >
              <option value="09:00">9:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="16:00">4:00 PM</option>
              <option value="17:00">5:00 PM</option>
            </select>
          </div>

          {/* Descripción breve */}
          <div>
            <label className="block text-sm font-bold text-white/80 mb-1">
              Breve descripción de lo que necesitas (opcional)
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows={3}
              className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
              placeholder="Cuéntanos un poco sobre tu proyecto..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-extrabold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_6px_20px_rgba(109,40,217,0.25)] hover:scale-[1.01] active:scale-[0.99]"
          >
            Enviar formulario
          </button>
        </form>

        {/* Pasos siguientes */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-3">📋 ¿Qué sigue?</h3>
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

        {/* Botón de volver */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-white/50 hover:text-white text-sm flex items-center justify-center gap-1 transition"
          >
            <ArrowLeft size={14} /> Volver al inicio
          </Link>
        </div>

      </div>
    </main>
  );
}