"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  InfoIcon,
  AlertCircle,
  FileText,
  Beaker,
  Shield,
  Truck,
} from "lucide-react";
import { ProductDetail } from "@/types/product";

interface ProductSelectorProps {
  product: ProductDetail;
}

export default function ProductSelector({ product }: ProductSelectorProps) {
  const [activeTab, setActiveTab] = useState("descripcion");

  const tabs = [
    { id: "descripcion", label: "Descripción", icon: <FileText size={18} /> },
    { id: "usos", label: "Usos y Aplicaciones", icon: <Beaker size={18} /> },
    {
      id: "almacenamiento",
      label: "Almacenamiento",
      icon: <Shield size={18} />,
    },
    { id: "entrega", label: "Envío y Entrega", icon: <Truck size={18} /> },
  ];

  // Función para obtener la información específica del producto
  const getInfoByTitle = (title: string) => {
    if (!product.informacion) return null;

    return product.informacion.find((info) =>
      info.titulo.toLowerCase().includes(title.toLowerCase())
    );
  };

  // Información de aplicaciones y usos
  const usosInfo = getInfoByTitle("usos") || {
    descripcion: "No hay información de usos disponible para este producto.",
  };

  // Información de almacenamiento
  const almacenamientoInfo = getInfoByTitle("almacenamiento") || {
    descripcion:
      "No hay información de almacenamiento disponible para este producto.",
  };

  return (
    <div className="w-full backdrop-blur-sm rounded-lg">
      {/* Tabs Navigation */}
      <div className="border-b border-gray-200">
        <div className="flex flex-wrap gap-1 sm:gap-0">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-3 text-sm font-medium transition-colors rounded-t-lg relative ${
                activeTab === tab.id
                  ? "text-azul"
                  : "text-gray-600 hover:text-azul/80 hover:bg-gray-50"
              }`}
              whileHover={{
                backgroundColor:
                  activeTab === tab.id
                    ? "transparent"
                    : "rgba(243, 244, 246, 0.8)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}

              {activeTab === tab.id && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-azul"
                  layoutId="activeTab"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === "descripcion" && (
            <motion.div
              key="descripcion"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-8"
            >
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-azul-dark flex items-center gap-2">
                  <FileText size={20} className="text-azul" />
                  Descripción Detallada
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {product.description ||
                    "No hay una descripción detallada disponible para este producto."}
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-azul-dark flex items-center gap-2">
                  <InfoIcon size={20} className="text-azul" />
                  Especificaciones
                </h3>
                <div className="space-y-3">
                  <div className="flex border-b border-gray-100 pb-2">
                    <div className="w-1/3 font-medium text-gray-600">
                      Presentación:
                    </div>
                    <div className="w-2/3 text-gray-800 text-sm text-end">
                      {product.presentacion || "No especificado"}
                    </div>
                  </div>
                  <div className="flex border-b border-gray-100 pb-2">
                    <div className="w-1/3 font-medium text-gray-600">
                      Categoría:
                    </div>
                    <div className="w-2/3 text-gray-800 text-sm  text-end">
                      {product.category || "No especificado"}
                    </div>
                  </div>
                  <div className="flex border-b border-gray-100 pb-2">
                    <div className="w-1/3 font-medium text-gray-600">
                      Concentración:
                    </div>
                    <div className="w-2/3 text-gray-800 text-sm  text-end">
                      99% (Grado Industrial)
                    </div>
                  </div>
                  <div className="flex">
                    <div className="w-1/3 font-medium text-gray-600">
                      Disponibilidad:
                    </div>
                    <div className="w-2/3 text-green-600 flex items-center text-sm  justify-end">
                      <CheckCircle2 size={16} className="mr-1" />
                      En stock
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "usos" && (
            <motion.div
              key="usos"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-semibold text-azul-dark flex items-center gap-2">
                <Beaker size={20} className="text-azul" />
                Usos y Aplicaciones
              </h2>

              <div className="bg-blue-50 border-l-4 border-azul p-4 rounded-r-lg mb-6">
                <p className="text-gray-700 italic">
                  "Este producto ha sido formulado para ofrecer resultados
                  óptimos en diversas aplicaciones industriales y agrícolas."
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-azul-dark mb-3">
                    Aplicaciones Principales
                  </h3>
                  <ul className="space-y-2">
                    {usosInfo.descripcion
                      .split(".")
                      .filter((uso) => uso.trim() !== "")
                      .map((uso, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-gray-600"
                        >
                          <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span>{uso.trim()}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-azul-dark mb-3">
                    Ventajas del Producto
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-gray-600">
                      <div className="rounded-full bg-green-100 p-1 mt-0.5">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      </div>
                      <span>Alta eficiencia en procesos industriales</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <div className="rounded-full bg-green-100 p-1 mt-0.5">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      </div>
                      <span>
                        Pureza garantizada para resultados consistentes
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <div className="rounded-full bg-green-100 p-1 mt-0.5">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      </div>
                      <span>
                        Compatible con equipos estándar de la industria
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <div className="rounded-full bg-green-100 p-1 mt-0.5">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      </div>
                      <span>Rendimiento óptimo con dosificación precisa</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "almacenamiento" && (
            <motion.div
              key="almacenamiento"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-semibold text-azul-dark flex items-center gap-2">
                <Shield size={20} className="text-azul" />
                Almacenamiento y Manipulación
              </h2>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3 mb-6">
                <AlertCircle
                  className="text-amber-500 flex-shrink-0 mt-0.5"
                  size={20}
                />
                <div>
                  <p className="font-semibold text-amber-800">Precaución:</p>
                  <p className="text-amber-700">
                    Siempre consulte la ficha de seguridad (MSDS) antes de
                    manipular este producto químico. Utilice el equipo de
                    protección personal adecuado.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-azul-dark mb-3">
                    Recomendaciones de Almacenamiento
                  </h3>
                  <ul className="space-y-2">
                    {almacenamientoInfo.descripcion
                      .split(".")
                      .filter((tip) => tip.trim() !== "")
                      .map((tip, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-gray-600"
                        >
                          <InfoIcon className="h-5 w-5 text-azul shrink-0 mt-0.5" />
                          <span>{tip.trim()}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-lg font-semibold text-azul-dark mb-3">
                    Condiciones Óptimas
                  </h3>

                  <div className="space-y-3">
                    <div className="flex border-b border-gray-200 pb-2">
                      <div className="w-1/2 font-medium text-gray-600">
                        Temperatura:
                      </div>
                      <div className="w-1/2 text-gray-800">15-25°C</div>
                    </div>
                    <div className="flex border-b border-gray-200 pb-2">
                      <div className="w-1/2 font-medium text-gray-600">
                        Humedad:
                      </div>
                      <div className="w-1/2 text-gray-800">Menos del 60%</div>
                    </div>
                    <div className="flex border-b border-gray-200 pb-2">
                      <div className="w-1/2 font-medium text-gray-600">
                        Exposición a luz:
                      </div>
                      <div className="w-1/2 text-gray-800">
                        Evitar luz directa
                      </div>
                    </div>
                    <div className="flex">
                      <div className="w-1/2 font-medium text-gray-600">
                        Vida útil:
                      </div>
                      <div className="w-1/2 text-gray-800">
                        24 meses (cerrado)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "entrega" && (
            <motion.div
              key="entrega"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-semibold text-azul-dark flex items-center gap-2">
                <Truck size={20} className="text-azul" />
                Envío y Entrega
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-azul-dark mb-3">
                    Información de Envío
                  </h3>

                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                    <div className="space-y-3">
                      <div className="flex border-b border-gray-100 pb-2">
                        <div className="w-1/2 font-medium text-gray-600">
                          Tiempo de preparación:
                        </div>
                        <div className="w-1/2 text-gray-800">1 día hábil</div>
                      </div>
                      <div className="flex border-b border-gray-100 pb-2">
                        <div className="w-1/2 font-medium text-gray-600">
                          Tiempo de entrega:
                        </div>
                        <div className="w-1/2 text-gray-800">
                          1-3 días hábiles
                        </div>
                      </div>
                      <div className="flex border-b border-gray-100 pb-2">
                        <div className="w-1/2 font-medium text-gray-600">
                          Cobertura:
                        </div>
                        <div className="w-1/2 text-gray-800">Nacional</div>
                      </div>
                      <div className="flex">
                        <div className="w-1/2 font-medium text-gray-600">
                          Tipo de transporte:
                        </div>
                        <div className="w-1/2 text-gray-800">
                          Terrestre / Aéreo
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-green-50 rounded-lg p-4 border border-green-100">
                    <h4 className="font-medium text-green-800 flex items-center gap-2 mb-2">
                      <CheckCircle2 size={18} className="text-green-600" />
                      Política de Garantía
                    </h4>
                    <p className="text-green-700 text-sm">
                      Todos nuestros productos tienen garantía de calidad. Si el
                      producto llega en mal estado o no cumple con las
                      especificaciones, puede solicitar un reemplazo o
                      devolución.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-azul-dark mb-3">
                    Consideraciones Especiales
                  </h3>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 bg-white p-3 rounded-lg border border-gray-200">
                      <InfoIcon className="h-5 w-5 text-azul shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-800">
                          Documentación
                        </p>
                        <p className="text-gray-600 text-sm">
                          El producto se envía con su ficha técnica y
                          certificados correspondientes.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-white p-3 rounded-lg border border-gray-200">
                      <InfoIcon className="h-5 w-5 text-azul shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-800">
                          Embalaje Especializado
                        </p>
                        <p className="text-gray-600 text-sm">
                          Utilizamos embalaje especial para proteger el producto
                          durante el transporte y evitar derrames.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 bg-white p-3 rounded-lg border border-gray-200">
                      <InfoIcon className="h-5 w-5 text-azul shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-800">
                          Pedidos Especiales
                        </p>
                        <p className="text-gray-600 text-sm">
                          Para pedidos de grandes volúmenes o presentaciones
                          específicas, contacte con nuestro equipo de ventas.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
