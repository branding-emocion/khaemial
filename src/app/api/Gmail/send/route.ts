// /app/api/Gmail/send/route.ts
import { NextResponse } from "next/server";
import { google } from "googleapis";
import { createMail } from "@/utils/gmail";
import { auth } from "@/auth";

interface EmailRequest {
  to: string;
  subject: string;
  message: string;
  htmlMessage?: string;
}

export async function POST(req: Request) {
  console.log("Enviando correo");
  const session = await auth();
  console.log("Session", session);

  if (!session) {
    return NextResponse.json({
      success: false,
      tipo: "error",
      message: "No estás autenticado, inicia sesión para enviar correos",
    });
  }

  try {
    const body: EmailRequest = await req.json();
    if (!body.to || !body.subject || !body.message) {
      return NextResponse.json({
        success: false,
        tipo: "error",
        message: "Faltan datos",
      });
    }

    // Crear un cliente OAuth2 con las credenciales de la sesión
    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({
      access_token: session.accessToken,
    });

    const gmail = google.gmail({ version: "v1", auth: oauth2Client });

    // Usar la versión actualizada de createMail que soporta HTML
    const rawMessage = createMail(
      body.to,
      body.subject,
      body.message,
      body.htmlMessage // Pasar el contenido HTML si existe
    );

    const response = await gmail.users.messages.send({
      userId: "me",
      requestBody: {
        raw: rawMessage,
      },
    });

    return NextResponse.json({
      success: true,
      tipo: "success",
      message: "Correo enviado exitosamente, revisa tu bandeja de entrada",
      data: response.data,
    });
  } catch (error: any) {
    console.error("Error enviando correo:", error);
    return NextResponse.json({
      success: false,
      tipo: "error",
      message: "Error enviando correo en la ruta: " + error.message,
    });
  }
}
