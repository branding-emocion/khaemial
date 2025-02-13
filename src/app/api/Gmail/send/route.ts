import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers"; // Importa el módulo de cookies
import oauth2Client from "@/utils/google-auth";
import { google } from "googleapis";
import { createMail } from "@/utils/gmail";
interface EmailRequest {
  to: string;
  subject: string;
  message: string;
}
export async function POST(req: Request) {
  try {
    const fetchAccessToken = async () => {
      const cookieStore = await cookies();
      const accessToken = cookieStore.get("google_access_token");
      const refreshToken = cookieStore.get("google_refresh_token");

      if (!accessToken) {
        console.error("Missing access token");
        return NextResponse.json({
          success: false,
          tipo: "error",
          message: "Usuario no autenticado, falta token de acceso",
        });
      }
      if (!refreshToken) {
        console.error("Missing refresh token");
        return;
      }
      oauth2Client.setCredentials({
        access_token: accessToken.value,
        refresh_token: refreshToken.value,
      });
    };

    fetchAccessToken();
    const body: EmailRequest = await req.json();
    if (!body.to || !body.subject || !body.message) {
      return NextResponse.json({
        success: false,
        tipo: "error",
        message: "Faltan datos",
      });
    }
    const mensaje = {
      to: body.to,
      subject: body.subject,
      message: body.message,
    };
    const gmail = google.gmail({ version: "v1", auth: oauth2Client });

    const rawMessage = createMail(mensaje.to, mensaje.subject, mensaje.message);

    const response = await gmail.users.messages.send({
      userId: "me",
      requestBody: {
        raw: rawMessage,
      },
    }); // Envia el correo
    return NextResponse.json({
      success: true,
      tipo: "success",
      message: "Correo enviado exitosamente",
      data: response.data,
    }); //esto es manejado con un then en el front, asi: .then((res) => console.log(res))
  } catch (error: any) {
    console.error("Error enviando correo en el metodo post:", error);
    return NextResponse.json({
      success: false,
      tipo: "error",
      message: "Error enviando correo: " + error.message,
    });
  }
}
