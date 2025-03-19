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
    <article className="md:flex gap-12 items-center bg-gradient-to-r from-blue-200 via-blue-400 to-blue-600 shadow-lg rounded-xl p-6 text-white">
      <div
        className="relative w-full min-h-[400px] md:w-[50%] overflow-hidden rounded-lg"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
      >
        {image ? (
          <Image
            src={image}
            alt={name}
            layout="fill"
            objectFit={isZoomed ? "cover" : "cover"}
            className={`rounded-lg transition-transform duration-300 ${
              isZoomed ? "scale-150" : "scale-100"
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-300 rounded-lg">
            <span className="text-gray-800">Sin imagen</span>
          </div>
        )}
        <FaSearch
          className="absolute top-2 right-2 text-white bg-black/50 rounded-full p-1 cursor-pointer hover:bg-black/70 transition"
          size={24}
        />
      </div>

      <div className="py-4 space-y-6 md:w-[50%]">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold capitalize text-white">{name}</h1>
          <p className="text-sm bg-blue-300 px-3 py-1 rounded-full inline-block text-black">
            {category ?? "Sin categoría"}
          </p>
          <div className="bg-blue-500 p-4 rounded-lg border border-white">
            <p className="font-semibold">Presentación:</p>
            <p className="font-medium">{presentacion ?? "No especificado"}</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Descripción</h3>
          <p>{description ?? "No hay descripción disponible"}</p>
        </div>
        <div className="space-y-2">
          <label className="font-semibold">Cantidad</label>
          <div className="flex items-center gap-3">
            <button
              className="p-3 border rounded-lg bg-blue-500 hover:bg-blue-400 transition"
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
            >
              <MinusIcon className="h-5 w-5 text-white" />
            </button>
            <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
            <button
              className="p-3 border rounded-lg bg-blue-500 hover:bg-blue-400 transition"
              onClick={increaseQuantity}
            >
              <PlusIcon className="h-5 w-5 text-white" />
            </button>
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
          <button
            className="py-3 w-full bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-md"
            onClick={addToCart}
          >
            Agregar al Carrito
            <CarritoIcon color="white" size={20} />
          </button>
          <button
            className="py-3 w-full border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition flex items-center justify-center gap-2 shadow-sm"
            onClick={showFichaTecnica}
          >
            Ficha Técnica
            <FaFileAlt size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}
