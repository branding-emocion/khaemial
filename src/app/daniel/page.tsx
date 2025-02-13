import { google } from "googleapis";
import { cookies } from "next/headers"; // Importa el módulo de cookies
import oauth2Client from "@/utils/google-auth";
import Button from "@/components/Button/Button";
import { createMail } from "@/utils/gmail";

export default function Page() {
  const fetchAccessToken = async () => {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("google_access_token");
    if (!accessToken) {
      console.error("Missing access token");
      return;
    }
    oauth2Client.setCredentials({ access_token: accessToken.value });
  };

  fetchAccessToken();
  const sendEmail = async (to: String, subject: String, message: String) => {
    try {
      const gmail = google.gmail({ version: "v1", auth: oauth2Client });

      const rawMessage = createMail(to, subject, message);

      const response = await gmail.users.messages.send({
        userId: "me",
        requestBody: {
          raw: rawMessage,
        },
      });

      console.log("Correo enviado:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error al enviar correo en la pagina de envio:", error);
      throw error;
    }
  };
  sendEmail("kevinabril093@gmail.com", "Prueba", "Confirma si llego el email");
  return <div></div>;
}
