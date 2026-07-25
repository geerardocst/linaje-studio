import { NextResponse } from "next/server";

// Usamos require en lugar de import para evitar problemas de resolución
const mercadopago = require('mercadopago');

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, price, quantity = 1 } = body;

    if (!title || !price) {
      return NextResponse.json(
        { error: "Faltan datos: title y price son obligatorios" },
        { status: 400 }
      );
    }

    // Configurar el SDK con el token (debe estar en .env.local)
    mercadopago.configure({
      access_token: process.env.MP_ACCESS_TOKEN,
    });

    const preference = {
      items: [
        {
          title,
          unit_price: Number(price),
          quantity: Number(quantity),
        },
      ],
      back_urls: {
        success: "https://linajestudio.cl/gracias",
        failure: "https://linajestudio.cl/error",
        pending: "https://linajestudio.cl/pendiente",
      },
      auto_return: "approved",
    };

    const response = await mercadopago.preferences.create(preference);

    return NextResponse.json({
      id: response.body.id,
      init_point: response.body.init_point,
    });
  } catch (error) {
    console.error("Error al crear preferencia:", error);
    return NextResponse.json(
      { error: "Error al crear la preferencia de pago" },
      { status: 500 }
    );
  }
}