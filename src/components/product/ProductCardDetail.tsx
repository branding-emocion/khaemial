"use client";

import { ProductDetail } from "@/types/product";
import CarritoIcon from "@/ux/icons/CarritoIcon";
import {
  FaFileAlt,
  FaSearch,
  FaFlask,
  FaTags,
  FaShieldAlt,
  FaCheck,
  FaClock,
} from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";
import {
  MinusIcon,
  PlusIcon,
  Info,
  CheckCircle,
  Truck,
  Award,
  AlertCircle,
} from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { productAdapter } from "@/adapters/productAdapter";
import { motion } from "framer-motion";

export default function ProductCardDetail({
  product,
}: {
  product: ProductDetail;
}) {
  const { name, category, description, image, presentacion } = product;
  const [isZoomed, setIsZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addProduct } = useCart();

  const addToCart = () => {
    const productCart = productAdapter(product);
    addProduct(productCart, quantity);
  };

  const showFichaTecnica = () => {
    window.open(
      "https://drive.google.com/file/d/1MEkjkCH4t1LhXb1pCro-3Eh3qkRqmprx/view",
      "_blank"
    );
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  return (
    <motion.div
      className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200 max-w-5xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <article className="lg:flex gap-8 items-start">
        {/* Columna izquierda: Imagen y características */}
        <div className="lg:w-[45%]">
          {/* Imagen con zoom */}
          <motion.div
            className="relative w-full h-[320px] overflow-hidden rounded-lg shadow-md bg-white mb-5 border border-gray-200"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            whileHover={{ boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
          >
            {image ? (
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className={`transition-transform duration-500 ${
                  isZoomed ? "scale-125" : "scale-100"
                }`}
                style={{ objectFit: isZoomed ? "cover" : "contain" }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <FaFlask className="text-gray-300" size={64} />
              </div>
            )}
            <motion.div
              className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-white transition-colors cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaSearch className="text-azul" size={20} />
            </motion.div>
          </motion.div>

          {/* Características destacadas */}
          <motion.div
            className="bg-white/90 rounded-lg shadow-sm p-4 border border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-3 text-sm">
              <FaShieldAlt className="text-azul" size={16} />
              Características destacadas
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-700 text-sm">
                <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <FaCheck className="text-azul" size={14} />
                </div>
                <span>Alta pureza garantizada para resultados óptimos</span>
              </li>
              <li className="flex items-center gap-3 text-gray-700 text-sm">
                <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Award className="text-azul" size={14} />
                </div>
                <span>Cumple con los estándares ISO internacionales</span>
              </li>
              <li className="flex items-center gap-3 text-gray-700 text-sm">
                <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Truck className="text-azul" size={14} />
                </div>
                <span>Entrega rápida en 24-48 horas a nivel nacional</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Columna derecha: Información del producto */}
        <div className="lg:w-[55%] py-2 space-y-5 mt-6 lg:mt-0">
          {/* Encabezado y categoría */}
          <div className="space-y-3">
            <motion.div
              className="flex items-center gap-2 flex-wrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="bg-azul/10 text-azul text-sm font-semibold px-3 py-1 rounded-full">
                {category ?? "Producto Químico"}
              </div>
              <div className="h-1 w-1 rounded-full bg-gray-300"></div>
              {/* <div className="text-gray-500 text-sm">
                Código: QM-{product.id}
              </div> */}
            </motion.div>

            <motion.h1
              className="text-2xl sm:text-3xl font-bold text-gray-800 leading-tight"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {name
                .split(" ")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")}
            </motion.h1>
          </div>

          {/* Presentación */}
          <motion.div
            className="bg-azul/5 border-l-4 border-azul p-4 rounded-r-lg"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-gray-700 font-semibold flex items-center gap-2">
              <FaFlask className="text-azul" size={16} />
              Presentación:
            </p>
            <p className="text-gray-600 pl-6 mt-1">
              {presentacion ?? "No especificado"}
            </p>
          </motion.div>

          {/* Descripción */}
          <motion.div
            className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-2 text-sm">
              <FaTags className="text-azul" size={14} />
              Descripción del producto
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {description ??
                "No hay descripción disponible para este producto."}
            </p>
          </motion.div>

          {/* Selector de cantidad */}
          <motion.div
            className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex justify-between items-center mb-3">
              <label className="font-semibold text-gray-800 text-sm">
                Cantidad
              </label>
              <div className="flex items-center text-green-600 text-xs">
                <CheckCircle size={14} className="mr-1" />
                <span>Disponible en stock</span>
              </div>
            </div>
            <div className="flex items-stretch gap-2">
              <motion.button
                className="p-2 border rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors disabled:opacity-50"
                onClick={decreaseQuantity}
                disabled={quantity <= 1}
                whileTap={{ scale: 0.95 }}
              >
                <MinusIcon className="h-4 w-4" />
              </motion.button>
              <div className="w-14 flex items-center justify-center border rounded-lg bg-white">
                <span className="text-center font-semibold">{quantity}</span>
              </div>
              <motion.button
                className="p-2 border rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={increaseQuantity}
                whileTap={{ scale: 0.95 }}
              >
                <PlusIcon className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>

          {/* Ventajas y especificaciones */}
          <motion.div
            className="grid grid-cols-3 gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="bg-azul/5 rounded-lg p-3 text-center border border-azul/20">
              <div className="font-bold text-azul text-xl">99%</div>
              <div className="text-xs text-gray-600">Pureza</div>
            </div>
            <div className="bg-azul/5 rounded-lg p-3 text-center border border-azul/20">
              <div className="font-bold text-azul text-xl">Según Destino</div>
              <div className="text-xs text-gray-600">Entrega</div>
            </div>
            <div className="bg-azul/5 rounded-lg p-3 text-center border border-azul/20">
              <div className="font-bold text-azul text-xl">ISO</div>
              <div className="text-xs text-gray-600">Certificado</div>
            </div>
          </motion.div>

          {/* Alerta de seguridad */}
          <motion.div
            className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <AlertCircle
              className="text-amber-500 flex-shrink-0 mt-0.5"
              size={18}
            />
            <div className="text-sm text-amber-800">
              <p className="font-semibold">Importante:</p>
              <p>
                Consulte la ficha técnica para instrucciones de manipulación y
                almacenamiento seguro.
              </p>
            </div>
          </motion.div>

          {/* Botones de acción */}
          <motion.div
            className="pt-2 flex flex-col gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <motion.button
              className="py-3 w-full bg-azul text-white rounded-lg font-semibold hover:bg-azul-dark transition-colors flex items-center justify-center gap-2 shadow-sm"
              onClick={addToCart}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Agregar al Carrito
              <CarritoIcon color="white" size={18} />
            </motion.button>
            <motion.button
              className="py-2.5 w-full border border-azul text-azul rounded-lg font-semibold hover:bg-azul/5 transition-colors flex items-center justify-center gap-2 text-sm"
              onClick={showFichaTecnica}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Ver Ficha Técnica
              <FaFileAlt size={16} />
            </motion.button>
          </motion.div>
        </div>
      </article>
    </motion.div>
  );
}
