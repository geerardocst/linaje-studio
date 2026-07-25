import { NextResponse } from "next/server";

// 👇 Usamos require
const nodemailer = require("nodemailer");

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

    if (!emailUser || !emailPass) {
      console.error("❌ Variables de entorno faltantes");
      return NextResponse.json(
        { error: "Configuración de correo incompleta" },
        { status: 500 }
      );
    }

    // ✅ CORRECCIÓN: createTransport (sin "er" al final)
    if (!nodemailer || typeof nodemailer.createTransport !== "function") {
      console.error("❌ nodemailer no está cargado correctamente");
      return NextResponse.json(
        { error: "Error interno del servidor" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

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

    console.log("✅ Correos enviados correctamente");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ Error completo:", error);
    return NextResponse.json(
      { error: `Error al enviar: ${error.message || "Error desconocido"}` },
      { status: 500 }
    );
  }
}