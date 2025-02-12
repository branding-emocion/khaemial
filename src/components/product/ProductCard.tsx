import Image from "next/image";
import { Product } from "@/types/newProduct";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
    const { name, category, description, image } = product;

    return (
        <article className="w-full rounded-md border-2 border-black/10 shadow-sm group hover:cursor-pointer overflow-hidden hover:border-azul-light transition-colors duration-300">
            {/* Image */}
            <div className="relative w-full h-[300px] group-hover:scale-110 transition-transform duration-300">
                {image ? (
                    <Image 
                        src={image}
                        alt={name}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-t-md"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                        <span className="text-gray-500">Sin imagen</span>
                    </div>
                )}
            </div>
            {/* Content */}
            <div className="px-4 py-6 flex flex-col items-start gap-1">
                <h2 className="text-base md:text-xl font-semibold hover:text-azul-light transition-colors duration-300">
                    {name.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}
                </h2>
                {category && <p className="text-gray-700 text-sm md:text-base">{category}</p>}
                <Link href={`/productos/${product.name.replace(/\s+/g, "-").toLowerCase()}`} 
                    className="py-3 font-semibold text-sm text-azul md:text-base">
                    Ver Detalles →
                </Link>
            </div>
        </article>
    );
}
