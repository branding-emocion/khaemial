"use client";
import React, { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import { useToast } from "@/hooks/use-toast";
type Data = {
  tipo: string;
  message: string;
};
export default function EmailSend() {
  const [data, setData] = useState<Data>();
  const [info, setInfo] = useState({
    to: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();
  useEffect(() => {
    if (!data) return;
    toast({
      title: data.tipo,
      description: data.message,
    });
  }, [data]);

  const sendEmail = async (to: String, subject: String, message: String) => {
    try {
      const response = await fetch("/api/Gmail/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to, subject, message }),
      }); // Envia el correo y espera la respuesta

      const data = await response.json();
      console.log("correo enviado (cliente)", data);
      setData(data); // Actualiza el estado con la respuesta
      return data;
    } catch (error) {
      console.error("Error enviando correo en el componente sendEmail:", error);
      throw error;
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-8 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-semibold">Enviar Correo</h1>
      <input
        type="email"
        placeholder="Para:"
        onChange={(e) => setInfo({ ...info, to: e.target.value })} //copia el estado y actualiza el campo to
        className="p-2 w-full max-w-md rounded border border-gray-300"
      />
      <input
        type="text"
        placeholder="Asunto:"
        onChange={(e) => setInfo({ ...info, subject: e.target.value })}
        className="p-2 w-full max-w-md rounded border border-gray-300"
      />
      <textarea
        placeholder="Mensaje:"
        onChange={(e) => setInfo({ ...info, message: e.target.value })}
        className="p-2 w-full max-w-md h-24 rounded border border-gray-300"
      />
      <Button
        onClick={() => {
          sendEmail(info.to, info.subject, info.message);
        }}
        text="Enviar Correo"
        className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer"
      />
    </div>
  );
}
