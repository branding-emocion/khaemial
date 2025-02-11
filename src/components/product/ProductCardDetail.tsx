"use client";

import { Product } from "@/types/product"
import CarritoIcon from "@/ux/icons/CarritoIcon";
import { FaFileAlt } from "react-icons/fa"; 
import Image from "next/image";
import { useState } from "react";
import { FaSearch } from "react-icons/fa"; 

export default function ProductCardDetail({product}: {product: Product}) {
    const {name, category, description, image} = product;
    const [isZoomed, setIsZoomed] = useState(false);

    const addToCart = () => {
        alert("Added to cart")
    }

    const showFichaTecnica = () => {
        alert("Ficha tecnica")
    }

    return (
        <article className="md:flex gap-10 items-center">            
            <div 
                className="relative w-full min-h-[400px] md:w-[50%] overflow-hidden"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
            >
                <Image 
                    src={image}
                    alt={name}
                    layout="fill"
                    objectFit={isZoomed ? "contain" : "cover"}
                    className={`rounded-sm transition-transform duration-300 ${isZoomed ? "scale-150" : "scale-100"}`}
                />
                <FaSearch 
                    className="absolute top-2 right-2 text-white bg-black/50 rounded-full p-1 cursor-pointer" 
                    size={24} 
                />
            </div>
            <div className="py-4 space-y-6 md:space-y-8 md:w-[50%]">
                <div className="space-y-2 md:space-y-4">
                    <h1 className="text-4xl font-bold">{name}</h1>
                    <p className="text-gray-700">{category}</p>
                </div>
                <div className="">
                    <h3 className="font-bold">Description</h3>
                    <p className="text-gray-700">{description}</p>
                </div>
                <div className="w-full flex justify-center gap-4">
                    <button 
                        className="py-2 px-6 bg-gray-300 rounded-sm text-black font-semibold flex gap-2 items-center justify-center hover:bg-gray-400 transition-colors"
                        onClick={showFichaTecnica}
                    >
                        <span>Ficha Técnica</span>
                        <FaFileAlt color="black" size={20} />
                    </button>
                    <button 
                        className="py-2 px-6 bg-azul-light/90 rounded-sm text-white font-semibold flex gap-2 items-center justify-center hover:bg-azul-light/50 transition-colors"
                        onClick={addToCart}
                    >
                        <span>Agregar al Carrito</span>
                        <CarritoIcon color="white" size={20} />
                    </button>
                </div>
            </div>
        </article>
    )
}