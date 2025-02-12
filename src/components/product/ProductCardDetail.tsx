"use client";

import { ProductNew } from "@/types/productNew";
import CarritoIcon from "@/ux/icons/CarritoIcon";
import { FaFileAlt, FaSearch } from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";

export default function ProductCardDetail({ product }: { product: ProductNew }) {
    const { name, category, description, image, presentacion } = product;
    const [isZoomed, setIsZoomed] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState("250ml");

    const addToCart = () => {
        alert(`Added ${quantity} x ${selectedSize} to cart`);
    };

    const showFichaTecnica = () => {
        window.open("https://drive.google.com/file/d/1MEkjkCH4t1LhXb1pCro-3Eh3qkRqmprx/view", "_blank");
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
        <article className="md:flex gap-10 items-center">
            {/* Imagen del producto */}
            <div
                className="relative w-full min-h-[400px] md:w-[50%] overflow-hidden"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
            >
                {image ? (
                    <Image
                        src={image}
                        alt={name}
                        layout="fill"
                        objectFit={isZoomed ? "cover" : "cover"}
                        className={`rounded-sm transition-transform duration-300 ${
                            isZoomed ? "scale-150" : "scale-100"
                        }`}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                        <span className="text-gray-500">Sin imagen</span>
                    </div>
                )}
                <FaSearch
                    className="absolute top-2 right-2 text-white bg-black/50 rounded-full p-1 cursor-pointer"
                    size={24}
                />
            </div>

            {/* Información del producto */}
            <div className="py-4 space-y-6 md:space-y-8 md:w-[50%]">
                <div className="space-y-2 md:space-y-4">
                    <h1 className="text-4xl font-bold">
                        {name.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}
                    </h1>
                    <p className="text-gray-700">{category ?? "Sin categoría"}</p>
                    <div className="bg-gray-100 p-3 rounded-lg">
                        <p className="text-gray-700 font-semibold">Presentación:</p>
                        <p className="text-gray-600 font-medium">{presentacion ?? "No especificado"}</p>
                    </div>
                </div>
                <div>
                    <h3 className="font-bold">Descripción</h3>
                    <p className="text-gray-700">{description ?? "No hay descripción disponible"}</p>
                </div>
                {/* Selección de cantidad */}
                <div className="space-y-2">
                    <label className="font-semibold">Cantidad</label>
                    <div className="flex items-center gap-2">
                        <button className="p-2 border rounded bg-gray-200" onClick={decreaseQuantity} disabled={quantity <= 1}>
                            <MinusIcon className="h-4 w-4" />
                        </button>
                        <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
                        <button className="p-2 border rounded bg-gray-200" onClick={increaseQuantity}>
                            <PlusIcon className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Botones de acción */}
                <div className="w-full flex flex-col gap-4">
                    <button
                        className="py-3 w-full bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                        onClick={addToCart}
                    >
                        Agregar al Carrito
                        <CarritoIcon color="white" size={20} />
                    </button>
                    <button
                        className="py-3 w-full border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
                        onClick={showFichaTecnica}
                    >
                        Ficha Técnica
                        <FaFileAlt color="black" size={20} />
                    </button>
                </div>
            </div>
        </article>
    );
}
