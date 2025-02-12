"use client";

import { useState } from "react";
import { CheckCircle2, InfoIcon } from "lucide-react";
import Head from "next/head";
import { ProductDetail } from "@/types/product";

interface ProductDetailsProps {
  product: ProductDetail;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [activeTab, setActiveTab] = useState("descripcion");

  const tabs = [
    { id: "descripcion", label: "Descripción" },
    { id: "almacenamiento", label: "Almacenamiento y Uso" },
  ];

  return (
    <>
      <Head>
        <title>Detalles del Producto | {product.name}</title>
        <meta name="description" content={product.description || ""} />
        <meta name="keywords" content={`${product.name}, cuidado, beneficios`} />
        <meta name="author" content="KhemiaIndustry" />
      </Head>

      <div className="w-full max-w-6xl mx-auto p-4 bg-gray-100 rounded-lg shadow-md">
        {/* Tabs Navigation */}
        <div className="border-b bg-white p-2 rounded-t-lg shadow-sm">
          <div className="flex flex-wrap -mb-px justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mt-6 p-6 bg-white rounded-b-lg shadow-sm">
          {activeTab === "descripcion" && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-4">Descripción Detallada</h2>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-3">Presentación</h3>
                <p className="text-gray-600 leading-relaxed">{product.presentacion}</p>
              </div>
            </div>
          )}

          {activeTab === "almacenamiento" && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-3">Usos Principales</h3>
                <ul className="space-y-2">
                  {product.informacion
                    ?.find((info) => info.titulo.toLowerCase() === "usos")
                    ?.descripcion.split(".")
                    .filter((uso) => uso.trim() !== "")
                    .map((uso, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        {uso.trim()}
                      </li>
                    ))}
                </ul>
              </div>
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-3">Almacenamiento</h3>
                <ul className="space-y-2">
                  {product.informacion
                    ?.find((info) => info.titulo.toLowerCase() === "almacenamiento")
                    ?.descripcion.split(".")
                    .filter((tip) => tip.trim() !== "")
                    .map((tip, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <InfoIcon className="h-5 w-5 text-blue-500 shrink-0" />
                        {tip.trim()}
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
