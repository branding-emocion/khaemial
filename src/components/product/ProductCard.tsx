"use client";

import Image from "next/image";
import { ProductCatalog } from "@/types/product";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaRegHeart, FaShoppingCart, FaInfoCircle } from "react-icons/fa";

export default function ProductCard({ product }: { product: ProductCatalog }) {
  const router = useRouter();
  const { name, category, description, image } = product;

  const handleClick = () => {
    router.push(
      `/productos/${encodeURIComponent(
        product.name.toLowerCase().replace(/ /g, "-")
      )}`
    );
  };

  return (
    <motion.article
      className="w-full rounded-lg border border-gray-200 bg-white/70 backdrop-blur-sm shadow-sm group hover:cursor-pointer overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full"
      onClick={handleClick}
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Imagen con overlay */}
      <div className="relative w-full h-[200px] sm:h-[240px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>

        <Image
          src={image || "/placeholder.png"}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 z-20 bg-azul/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
          {category}
        </div>

        {/* Acciones rápidas */}
        <div className="absolute right-2 top-2 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.button
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-700 hover:text-azul-dark hover:bg-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              // Aquí iría la lógica para agregar a favoritos
            }}
          >
            <FaRegHeart size={15} />
          </motion.button>

          <motion.button
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-700 hover:text-azul-dark hover:bg-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              // Aquí iría la lógica para vista rápida
            }}
          >
            <FaInfoCircle size={15} />
          </motion.button>
        </div>
      </div>

      {/* Contenido */}
      <div className="flex-1 p-5 flex flex-col gap-2">
        <div>
          <h2 className="text-base font-semibold text-gray-800 group-hover:text-azul-light transition-colors duration-300 line-clamp-2">
            {name}
          </h2>

          <p className="text-gray-500 text-sm mt-1 flex items-center">
            <span className="inline-block w-2 h-2 bg-azul-light rounded-full mr-2"></span>
            {category}
          </p>
        </div>

        {/* Descripción breve o características */}
        {description && (
          <p className="text-gray-600 text-sm line-clamp-2 mt-1">
            {description}
          </p>
        )}

        {/* Precio o etiqueta disponible */}
        <div className="mt-auto pt-3">
          <div className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded inline-block mb-3">
            Consultar precio
          </div>
          {/* {product.price ? (
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-lg font-bold text-azul-dark">
                S/ {product.price}
              </span>
              {product.oldPrice && (
                <span className="text-sm text-gray-400 line-through">
                  S/ {product.oldPrice}
                </span>
              )}
            </div>
          ) : (
            <div className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded inline-block mb-3">
              Consultar precio
            </div>
          )} */}

          <motion.button
            className="py-2.5 font-medium text-sm w-full bg-azul text-white rounded-md hover:bg-azul-dark transition-colors flex items-center justify-center gap-2 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Ver Detalles
            <span className="group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
