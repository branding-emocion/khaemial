import React from "react";
import oauth2Client from "@/utils/google-auth";
import Link from "next/link";
export default function GmailApi() {
  const SCOPES = ["https://www.googleapis.com/auth/gmail.send"]; // alcance de permisos
  const getAuthUrl = () => {
    const authUrl = oauth2Client.generateAuthUrl({
      access_type: "offline", // Permite obtener un refresh token
      prompt: "consent", // <-- Fuerza la pantalla de consentimiento cada vez
      scope: SCOPES,
    });
    return authUrl;
  };
  return (
    <div>
      <Link
        href={getAuthUrl()}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Login to Google
      </Link>
    </div>
  );
}
