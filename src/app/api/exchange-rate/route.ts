import { NextResponse } from "next/server";

const API_URL = "https://api.apis.net.pe/v2/sunat/tipo-cambio";
const API_TOKEN = "apis-token-13775.cEpyCA5LizNCefRzZuBnWDuJsVM3MOYd";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");

  if (!date) {
    return NextResponse.json({ error: "Falta la fecha" }, { status: 400 });
  }

  try {
    const response = await fetch(`${API_URL}?date=${date}`, {
      headers: { Authorization: `Bearer ${API_TOKEN}` },
    });

    if (!response.ok) {
      throw new Error(`Error en la API: ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Error obteniendo el tipo de cambio" }, { status: 500 });
  }
}