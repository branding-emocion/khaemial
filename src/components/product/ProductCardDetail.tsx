"use client";

import { ProductDetail } from "@/types/product";
import CarritoIcon from "@/ux/icons/CarritoIcon";
import { FaFileAlt, FaSearch } from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";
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
    <article className="md:flex gap-12 items-center bg-gradient-to-b from-white via-blue-100 to-blue-400 shadow-2xl rounded-xl p-6 text-blue-900 border border-blue-300/50 relative overflow-hidden">
      {/* Detalles decorativos en el fondo */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-300 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="absolute bottom-1/2 right-1/3 w-48 h-48 bg-white rounded-full filter blur-3xl"></div>
      </div>

      <div
        className="relative w-full min-h-[400px] md:w-[50%] overflow-hidden rounded-lg shadow-lg group"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
      >
        {image ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/70 via-blue-400/40 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Image
              src={image}
              alt={name}
              layout="fill"
              objectFit={isZoomed ? "cover" : "cover"}
              className={`rounded-lg transition-transform duration-500 ${
                isZoomed ? "scale-125" : "scale-100"
              }`}
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-white/80 to-blue-100/80 rounded-lg border border-blue-300/50">
            <span className="text-blue-600">Sin imagen</span>
          </div>
        )}
        <div className="absolute top-2 right-2 z-20 bg-white/70 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer hover:bg-blue-100 hover:scale-110 shadow-lg">
          <FaSearch className="text-blue-700" size={18} />
        </div>
      </div>

      <div className="py-4 space-y-6 md:w-[50%] relative z-10">
        <div className="space-y-3">
          <div className="flex items-center">
            <h1 className="text-4xl font-bold capitalize text-blue-800 relative">
              {name}
              <span className="absolute bottom-0 left-0 w-1/3 h-1 bg-blue-500 rounded-full"></span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs bg-white/80 px-3 py-1 rounded-full text-blue-700 border border-blue-300/50 shadow-sm uppercase tracking-wide">
              {category ?? "Sin categoría"}
            </span>
          </div>
          
          <div className="bg-gradient-to-r from-white to-blue-200 p-4 rounded-lg border border-blue-300/50 shadow-inner">
            <p className="font-semibold text-blue-700">Presentación:</p>
            <p className="font-medium text-blue-800">{presentacion ?? "No especificado"}</p>
          </div>
        </div>
        
        <div className="bg-white/50 backdrop-blur-sm p-4 rounded-lg border border-blue-300/30">
          <h3 className="font-bold text-blue-700 mb-2">Descripción</h3>
          <p className="text-blue-800">{description ?? "No hay descripción disponible"}</p>
        </div>
        
        <div className="space-y-2">
          <label className="font-semibold text-blue-700">Cantidad</label>
          <div className="flex items-center gap-3">
            <button
              className="p-3 border border-blue-300/50 rounded-lg bg-gradient-to-b from-white to-blue-100 hover:to-blue-200 transition-all shadow-md hover:shadow-blue-300/20 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
            >
              <MinusIcon className="h-5 w-5 text-blue-600" />
            </button>
            <span className="w-12 text-center text-lg font-semibold bg-white/70 rounded-lg py-2 border border-blue-300/30 text-blue-700">{quantity}</span>
            <button
              className="p-3 border border-blue-300/50 rounded-lg bg-gradient-to-b from-white to-blue-100 hover:to-blue-200 transition-all shadow-md hover:shadow-blue-300/20"
              onClick={increaseQuantity}
            >
              <PlusIcon className="h-5 w-5 text-blue-600" />
            </button>
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
          <button
            className="py-3 w-full bg-gradient-to-r from-blue-500 via-blue-400 to-blue-500 text-white rounded-lg font-semibold hover:from-blue-400 hover:via-blue-300 hover:to-blue-400 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-300/30 relative overflow-hidden group"
            onClick={addToCart}
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 flex items-center gap-2">
              Agregar al Carrito
              <CarritoIcon color="currentColor" size={20} />
            </span>
          </button>
          
          <button
            className="py-3 w-full bg-gradient-to-r from-white/80 to-blue-100/80 backdrop-blur-sm text-blue-700 rounded-lg font-semibold border border-blue-300/50 hover:bg-white hover:to-blue-200/80 transition-all flex items-center justify-center gap-2 shadow-md relative overflow-hidden group"
            onClick={showFichaTecnica}
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-blue-200/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 flex items-center gap-2">
              Ficha Técnica
              <FaFileAlt size={20} />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}