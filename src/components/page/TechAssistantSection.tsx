"use client";
import React from "react";
import Button from "../Button/Button";
import { phoneNumber } from "@/utils/consts";
export default function TechAssistantSection() {
  return (
    <section>
      <article className="flex flex-col justify-center items-center">
        <h3 className="md:text-5xl text-3xl text-azul font-bold text-center">
          ¿Necesita Asistencia Técnica?
        </h3>
        <div className="h-1 w-24 bg-blue-600 my-4 rounded-full"></div>
        <p className="text-center">
          Nuestro equipo de expertos está disponible para ayudarle con sus
          consultas técnicas y requerimientos específicos.
        </p>
      </article>
      <br />
      <br />
      <article className="flex items-center justify-center gap-4">
        <Button
          text="Whatsapp"
          type="whatsapp"
          onClick={() => {
            window.open(
              `https://wa.me/${phoneNumber}?text=Hola,%20necesito%20asistencia%20técnica`,
              "_blank"
            );
          }}
        ></Button>
        {/* <Button text="Correo" type="email"></Button> */}
        {/* <Button text="Whatsapp" type="whatsapp"></Button> */}
      </article>
    </section>
  );
}
