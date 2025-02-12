export const createMail = (to: String, subject: String, message: String) => {
  const str = [`To: ${to}`, `Subject: ${subject}`, "", message].join("\n");

  // Codifica el mensaje en Base64
  const encodedMessage = Buffer.from(str)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  return encodedMessage;
};
