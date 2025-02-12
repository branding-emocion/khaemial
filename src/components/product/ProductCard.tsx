"use client"

import Image from "next/image";
import { ProductNew } from "@/types/productNew";
import { useRouter } from "next/navigation";


export default function ProductCard({ product }: { product: ProductNew }) {
    const router = useRouter();
    const { name, category, description, image } = product;

    const handleClick = () => {
        // href={`/productos/${product.name.replace(/\s+/g, "-").toLowerCase()}`}
        router.push(`/productos/${product.name.replace(/\s+/g, "-").toLowerCase()}`);
    }
    return (
        <article className="w-full rounded-md border-2 border-black/10 shadow-sm group hover:cursor-pointer overflow-hidden hover:border-azul-light transition-colors duration-300 flex flex-col"
            onClick={handleClick}
        >
            {/* Image */}
            <div className="relative w-full h-[200px] md:h-[300px] group-hover:scale-110  transition-transform duration-300">
                <Image 
                    src={image || "/placeholder.png"}
                    alt={name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-t-md"
                />
            </div>
            {/* Content */}
            <div className="flex-1 px-4 py-6 flex flex-col items-start gap-1 justify-between">
                <div className="space-y-1">
                    <h2 className="text-sm md:text-base font-semibold hover:text-azul-light transition-colors duration-300">{name}</h2>
                    <p className="text-gray-700 text-sm text-muted-foreground">{category}</p>
                </div>
                <button className="mt-4 py-2 font-semibold text-sm w-full bg-azul-light text-white">
                    Ver Detalles →
                </button>
            </div>
        </article>
    );
}

