import { NextResponse } from "next/server";
const nodemailer = require("nodemailer");

export const runtime = 'nodejs';

export async function POST(request: Request) {
  console.log("📨 API llamada");

  try {
    const body = await request.json();
    const { nombre, email, telefono, empresa, descripcion, archivoUrl } = body;

    if (!nombre || !email || !telefono || !descripcion) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios" },
        { status: 400 }
      );
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    console.log("📧 EMAIL_USER:", emailUser);
    console.log("🔑 EMAIL_PASS configurado:", !!emailPass);

    if (!emailUser || !emailPass) {
      console.error("❌ Variables de entorno faltantes");
      return NextResponse.json(
        { error: "Configuración de correo incompleta" },
        { status: 500 }
      );
    }

    // ✅ Usamos createTransport (con "t" al final, no "r")
    if (typeof nodemailer.createTransport !== "function") {
      console.error("❌ nodemailer.createTransport no es una función");
      return NextResponse.json(
        { error: "Error interno del servidor" },
        { status: 500 }
      );
    }

    // Configuración más robusta (con host y puerto explícitos)
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // true para 465, false para otros puertos
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    console.log("🚀 Transporter creado");

    // Correo para admin
    await transporter.sendMail({
      from: emailUser,
      to: emailUser,
      subject: `Nuevo proyecto de ${nombre}`,
      html: `
        <h2>Nuevo proyecto desde Linaje Studio</h2>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${telefono}</p>
        <p><strong>Empresa:</strong> ${empresa || "No especificada"}</p>
        <p><strong>Descripción:</strong></p>
        <p>${descripcion}</p>
        ${archivoUrl ? `<p><strong>Archivo adjunto:</strong> <a href="${archivoUrl}" target="_blank">${archivoUrl}</a></p>` : ""}
      `,
    });

    console.log("✅ Correo a admin enviado");

    // Correo de confirmación para cliente
    await transporter.sendMail({
      from: emailUser,
      to: email,
      subject: "¡Gracias por confiar en Linaje Studio!",
      html: `
        <h2>¡Hola ${nombre}!</h2>
        <p>Hemos recibido tu formulario y los detalles de tu proyecto.</p>
        ${archivoUrl ? `<p>Hemos recibido tu archivo: <a href="${archivoUrl}" target="_blank">Ver archivo</a></p>` : ""}
        <p>En las próximas 24 horas te contactaremos para coordinar los siguientes pasos.</p>
        <p>¡Estamos emocionados de trabajar contigo!</p>
        <p>— El equipo de Linaje Studio</p>
      `,
    });

    console.log("✅ Correo a cliente enviado");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ Error completo:", error);
    return NextResponse.json(
      { error: `Error al enviar: ${error.message || "Error desconocido"}` },
      { status: 500 }
    );
  }
}