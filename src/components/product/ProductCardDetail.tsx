"use client";

import { ProductDetail } from "@/types/product";
import CarritoIcon from "@/ux/icons/CarritoIcon";
import { FaFileAlt, FaSearch, FaFlask, FaTags } from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";
import { MinusIcon, PlusIcon, Info, CheckCircle } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { productAdapter } from "@/adapters/productAdapter";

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
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 shadow-lg max-w-5xl mx-auto">
      <article className="md:flex gap-6 items-start">
        {/* Imagen del producto con estilo laboratorio */}
        <div className="md:w-[45%]">
          <div
            className="relative w-full h-[320px] overflow-hidden rounded-lg shadow-md bg-white mb-3 border border-slate-200"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
          >
            {image ? (
              <Image
                src={image}
                alt={name}
                layout="fill"
                objectFit={isZoomed ? "cover" : "contain"}
                className={`transition-transform duration-300 ${
                  isZoomed ? "scale-125" : "scale-100"
                }`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <FaFlask className="text-gray-300" size={64} />
              </div>
            )}
            <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-white transition-colors">
              <FaSearch className="text-blue-600 cursor-pointer" size={20} />
            </div>
          </div>

          {/* Características destacadas */}
          <div className="bg-white rounded-lg shadow-md p-3 border border-slate-200">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-2 text-sm">
              <Info size={16} className="text-blue-600" />
              Características
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-gray-700">
                <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                Alta pureza garantizada
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                Cumple estándares ISO
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                Entrega en 24-48h
              </li>
            </ul>
          </div>
        </div>

        {/* Información del producto */}
        <div className="py-2 space-y-4 md:space-y-5 md:w-[55%]">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                {category ?? "Producto Químico"}
              </div>
              <div className="h-1 w-1 rounded-full bg-gray-300"></div>
              <div className="text-gray-500 text-sm">
                Código: QM-{Math.floor(Math.random() * 10000)}
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 leading-tight">
              {name
                .split(" ")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")}
            </h1>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <p className="text-gray-700 font-semibold flex items-center gap-2">
                <FaFlask className="text-blue-600" />
                Presentación:
              </p>
              <p className="text-gray-700 font-medium pl-6">
                {presentacion ?? "No especificado"}
              </p>
            </div>
          </div>

          <div className="bg-white shadow-sm rounded-lg p-3 border border-slate-200">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-1 text-sm">
              <FaTags className="text-blue-600" size={14} />
              Descripción
            </h3>
            <p className="text-gray-700 text-sm">
              {description ?? "No hay descripción disponible"}
            </p>
          </div>

          {/* Selección de cantidad */}
          <div className="bg-white shadow-sm rounded-lg p-3 border border-slate-200">
            <div className="flex justify-between items-center mb-2">
              <label className="font-semibold text-gray-800 text-sm">
                Cantidad
              </label>
              <div className="flex items-center text-green-600 text-xs">
                <CheckCircle size={14} className="mr-1" />
                <span>Disponible en stock</span>
              </div>
            </div>
            <div className="flex items-stretch gap-2">
              <button
                className="p-2 border rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                onClick={decreaseQuantity}
                disabled={quantity <= 1}
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <div className="w-12 flex items-center justify-center border rounded-lg bg-white">
                <span className="text-center font-semibold">{quantity}</span>
              </div>
              <button
                className="p-2 border rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                onClick={increaseQuantity}
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Ventajas del producto */}
          <div className="flex gap-2 mb-2">
            <div className="flex-1 bg-blue-50 rounded-lg p-2 text-center border border-blue-100">
              <div className="font-bold text-blue-800 text-xl">99%</div>
              <div className="text-xs text-blue-600">Pureza</div>
            </div>
            <div className="flex-1 bg-blue-50 rounded-lg p-2 text-center border border-blue-100">
              <div className="font-bold text-blue-800 text-xl">24h</div>
              <div className="text-xs text-blue-600">Entrega</div>
            </div>
            <div className="flex-1 bg-blue-50 rounded-lg p-2 text-center border border-blue-100">
              <div className="font-bold text-blue-800 text-xl">ISO</div>
              <div className="text-xs text-blue-600">Certificado</div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="w-full flex flex-col gap-3">
            <button
              className="py-3 w-full bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-md"
              onClick={addToCart}
            >
              Agregar al Carrito
              <CarritoIcon color="white" size={18} />
            </button>
            <button
              className="py-2 w-full border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 text-sm"
              onClick={showFichaTecnica}
            >
              Ficha Técnica
              <FaFileAlt size={16} />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
