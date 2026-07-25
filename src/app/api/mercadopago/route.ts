import { NextResponse } from "next/server";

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

    // Token de acceso (desde variables de entorno)
    const accessToken = process.env.MP_ACCESS_TOKEN;

    if (!accessToken) {
      console.error("MP_ACCESS_TOKEN no configurado");
      return NextResponse.json(
        { error: "Token de Mercado Pago no configurado" },
        { status: 500 }
      );
    }

    // Construir la preferencia
    const preference = {
      items: [
        {
          title: title,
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
      payment_methods: {
        installments: 12,
        default_installments: 1,
      },
      binary_mode: true,
    };

    // Llamar a la API de Mercado Pago directamente
    const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(preference),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Error en Mercado Pago:", data);
      return NextResponse.json(
        { error: data.message || "Error al crear preferencia" },
        { status: response.status }
      );
    }

    return NextResponse.json({
      id: data.id,
      init_point: data.init_point,
    });
  } catch (error) {
    console.error("Error al crear preferencia:", error);
    return NextResponse.json(
      { error: "Error al crear la preferencia de pago" },
      { status: 500 }
    );
  }
}