"use client";

import { Product } from "@/types/product"
import CarritoIcon from "@/ux/icons/CarritoIcon";
import Image from "next/image";

export default function ProductCardDetail({product}: {product: Product}) {
    const {name, category, description, image} = product;

    const addToCart = () => {
        alert("Added to cart")
    }

    return (
        <article className="md:flex gap-10 items-center">            
            <div className="relative w-full min-h-[400px] md:w-[50%]">
                <Image 
                    src={image}
                    alt={name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-sm"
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
                <div className="w-full flex justify-end">
                    <button 
                        className="w-full py-2 px-8 bg-azul-light/90 rounded-sm text-white font-semibold flex gap-2 items-center justify-center hover:bg-azul-light/50 transition-colors"
                        onClick={addToCart}
                    >
                        <span>Agregar Al Carrito</span><CarritoIcon color="white" size={20}/>
                    </button>
                </div>
            </div>
        </article>
    )
}