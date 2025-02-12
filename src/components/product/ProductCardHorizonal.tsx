import { ProductNew } from "@/types/productNew";
import Image from "next/image";


export default function ProductCardHorizontal({product}: {product: ProductNew}) {
  return (
    <div className="w-full rounded-md border-2 border-black/10 shadow-sm group hover:cursor-pointer overflow-hidden hover:border-azul-light transition-colors duration-300 flex items-center gap-10">
        <div className="relative w-[150px] sm:w-[200px] h-[200px] group-hover:scale-110  transition-transform duration-300">
            <Image 
                src={product.image || "/placeholder.png"}
                alt={product.name}
                layout="fill"
                objectFit="cover"
                className="rounded-t-md"
            />
        </div>
        <div className="">
            <h2 className="text-base font-semibold hover:text-azul-light transition-colors duration-300">{product.name}</h2>
            <p className="text-gray-700 text-sm text-muted-foreground">{product.category}</p>            
            <button className="mt-4 px-2 py-1 sm:px-8 font-semibold text-sm bg-azul-light text-white">
              Ver Detalles →
          </button>
        </div>

    </div>
  )
    
}