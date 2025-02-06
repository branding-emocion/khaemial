
"use client"; 

import React, { useState } from "react";
import SearchBar from "../components/SearchBar/SearchBarItem"; // Asegúrate de que la ruta sea la correcta.
import Cart from "../components/Cart/Cart"
import ServicesCart from "../components/ServicesCart/ServicesCartItem"
import Button from "../components/Button/Button"

const Page = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log("Buscando: ", query);
  };

  return (
    <div className="bg-white">
      <h1>Bienvenido a la página de búsqueda</h1>
      <div className="p-4">
        <SearchBar onSearch={handleSearch} />
      </div>
      <p>Resultado de la búsqueda: {searchQuery}</p>
      <div className="flex justify-center items-center min-h-screen">
        <Cart />
      </div>
      <div className="p-4 bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="grid gap-6 flex sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl ">
          <ServicesCart
            title="Logística"
            description="Servicio logístico integral que asegura la entrega puntual y en perfectas condiciones de nuestros productos."
          />
          <ServicesCart
            title="Asesoramiento Técnico"
            description="Asesoramiento técnico personalizado para maximizar el rendimiento de nuestros productos químicos."
          />
          <ServicesCart
            title="Distribución de Productos Químicos"
            description="Distribución confiable y personalizada para impulsar la productividad y el éxito de nuestros clientes."
          />
        </div>
      </div>
      
      <div className="space-y-4">
      <Button text="Cotizar" type="cotizar" onClick={() => alert("Cotizar")} />
        <Button text="WhatsApp" type="whatsapp" onClick={() => alert("WhatsApp")} />
        <Button text="Email" type="email" onClick={() => alert("Email")} />
        <Button text="Mensaje" type="contactenos" onClick={() => alert("Phone")} />
      </div>

    </div>
  );
};


export default Page;