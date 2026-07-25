import { NextResponse } from "next/server";
import * as nodemailer from "nodemailer";

export async function POST(request: Request) {
  console.log("📨 API /api/enviar-formulario llamada");

  try {
    const body = await request.json();
    console.log("📝 Datos recibidos:", body);

    const { nombre, email, telefono, empresa, descripcion } = body;

    if (!nombre || !email || !telefono || !descripcion) {
      console.log("❌ Campos faltantes");
      return NextResponse.json(
        { error: "Todos los campos son obligatorios" },
        { status: 400 }
      );
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    console.log("📧 EMAIL_USER:", emailUser);
    console.log("🔑 EMAIL_PASS presente:", !!emailPass);

    if (!emailUser || !emailPass) {
      console.log("❌ Variables de entorno faltantes");
      return NextResponse.json(
        { error: "Configuración de correo incompleta" },
        { status: 500 }
      );
    }

    // Configurar Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    console.log("📤 Enviando correo a admin...");

    // Correo para ti (admin)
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
      `,
    });

    console.log("✅ Correo a admin enviado");

    // Correo de confirmación para el cliente
    await transporter.sendMail({
      from: emailUser,
      to: email,
      subject: "¡Gracias por confiar en Linaje Studio!",
      html: `
        <h2>¡Hola ${nombre}!</h2>
        <p>Hemos recibido tu formulario y los detalles de tu proyecto.</p>
        <p>En las próximas 24 horas te contactaremos para coordinar los siguientes pasos.</p>
        <p><strong>Resumen de tu proyecto:</strong></p>
        <p>${descripcion}</p>
        <p>Mientras tanto, puedes visitar nuestro sitio: <a href="https://linajestudio.cl">linajestudio.cl</a></p>
        <p>¡Estamos emocionados de trabajar contigo!</p>
        <p>— El equipo de Linaje Studio</p>
      `,
    });

    console.log("✅ Correo a cliente enviado");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ Error completo:", error);
    return NextResponse.json(
      { error: "Error al enviar el mensaje" },
      { status: 500 }
    );
  }
}