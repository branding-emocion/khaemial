// import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";
import { google } from "googleapis";
import { createMail } from "@/utils/gmail";
import { auth, signIn } from "@/auth";

interface EmailRequest {
  to: string;
  subject: string;
  message: string;
}

export async function POST(req: Request) {
  console.log("Enviando correo");
  const session = await auth();
  console.log("Session", session);

  if (!session) {
    // signIn("google");
    // redirect("/api/auth/signin?callbackUrl=/api/Gmail/send");
    // No hay sesión, no se puede enviar el correo
    // autenticar al usuario
    return NextResponse.json({
      success: false,
      tipo: "error",
      message: "No estás autenticado, inicia sesión para enviar correos",
    });
    // return NextResponse.json({
    //   success: false,
    //   tipo: "error",
    //   message: "Usuario no autenticado, falta token de acceso",
    // });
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

    const mensaje = {
      to: body.to,
      subject: body.subject,
      message: body.message,
    };

    // Crear un cliente OAuth2 con las credenciales de la sesión
    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({
      access_token: session.accessToken,
    });

    const gmail = google.gmail({ version: "v1", auth: oauth2Client });

    const rawMessage = createMail(mensaje.to, mensaje.subject, mensaje.message);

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
