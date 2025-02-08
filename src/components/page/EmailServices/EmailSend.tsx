"use client";
import React, { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import { useToast } from "@/hooks/use-toast";
type Data = {
  tipo: string;
  message: string;
};
export default function EmailSend() {
  const [data, setData] = useState<Data>({ tipo: "", message: "" });
  const { toast } = useToast();
  useEffect(() => {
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
      console.error("Error enviando correo:", error);
      throw error;
    }
  };

  return (
    <>
      <Button
        onClick={() => {
          sendEmail(
            "kevinabril093@gmail.com",
            "Prueba 2",
            "Este es un mensaje de prueba"
          );
        }}
        text="Enviar Correo"
      ></Button>
    </>
  );
}
