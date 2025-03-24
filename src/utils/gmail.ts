// /utils/gmail.ts
export function createMail(
  to: string,
  subject: string,
  message: string,
  htmlMessage?: string
) {
  // Generar un límite para la parte MIME multipart
  const boundary = `----${Math.random().toString(36).substring(2)}`;

  // Crear el encabezado del correo
  const headers = [
    `From: Khemia Industrial <me>`,
    `To: ${to}`,
    `Subject: ${subject}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ].join("\r\n");

  // Iniciar el cuerpo del mensaje
  let emailBody = `${headers}\r\n\r\n`;

  // Agregar la versión de texto plano
  emailBody += `--${boundary}\r\n`;
  emailBody += `Content-Type: text/plain; charset="UTF-8"\r\n`;
  emailBody += `Content-Transfer-Encoding: 7bit\r\n\r\n`;
  emailBody += `${message}\r\n\r\n`;

  // Si hay contenido HTML, agregarlo como una parte alternativa
  if (htmlMessage) {
    emailBody += `--${boundary}\r\n`;
    emailBody += `Content-Type: text/html; charset="UTF-8"\r\n`;
    emailBody += `Content-Transfer-Encoding: 7bit\r\n\r\n`;
    emailBody += `${htmlMessage}\r\n\r\n`;
  }

  // Cerrar el límite del mensaje
  emailBody += `--${boundary}--`;

  // Codificar en base64 y formatear para la API de Gmail
  const encodedEmail = Buffer.from(emailBody)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  return encodedEmail;
}
