import { NextResponse } from "next/server";
import { cookies } from "next/headers"; // Importa el módulo de cookies
import oauth2Client from "@/utils/google-auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url); // Extrae los parámetros de la URL
  const code = searchParams.get("code"); // Obtiene el código de autorización
  const error = searchParams.get("error"); // Verifica si hay errores

  // Si hay un error, responde con un mensaje de error
  if (error) {
    return new Response("Error: " + error, { status: 400 });
  }

  // Si no hay código, responde con un error
  if (!code) {
    return new Response("Error: Missing code", { status: 400 });
  }

  try {
    // Intercambia el código por tokens de acceso y refresco
    const { tokens } = await oauth2Client.getToken(code);
    console.log("token:", tokens);
    // Guarda el token de acceso en una cookie
    const cookieStore = await cookies();
    cookieStore.set({
      name: "google_access_token", // Nombre de la cookie
      value: tokens.access_token || "", // Valor del token de acceso
      path: "/", // La cookie es válida para todas las rutas
      httpOnly: true, // Evita que la cookie sea accesible desde JavaScript en el navegador
      secure: process.env.NODE_ENV === "production", // Solo envía la cookie sobre HTTPS en producción
      sameSite: "lax", // Restringe el envío de la cookie a sitios externos
      maxAge: tokens.expiry_date
        ? Math.floor((tokens.expiry_date - Date.now()) / 1000)
        : 60 * 60 * 24 * 7, // Tiempo de vida de la cookie (en segundos)
    });
    // También puedes guardar el refresh_token si lo necesitas
    if (tokens.refresh_token) {
      cookieStore.set({
        name: "google_refresh_token",
        value: tokens.refresh_token || "",
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // Ejemplo: 7 días
      });
      console.log("Refresh token saved");
    }
    // Redirige al usuario a una página específica después de guardar las cookies
    return NextResponse.redirect(new URL("/send", req.url)); // Redirige a la página /daniel después de guardar las cookies de acceso. req.url contiene la URL actual
  } catch (e: any) {
    console.error("Failed to exchange code for tokens:", e);
    return new Response("Failed to exchange code for tokens: " + e.message, {
      status: 400,
    });
  }
}
